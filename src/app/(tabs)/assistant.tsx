import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '@/components/AppText';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { IconButton } from '@/components/IconButton';
import { OfflineBanner } from '@/components/OfflineBanner';
import { useToast } from '@/components/Toast';
import { useApp } from '@/context/AppContext';
import { chatGreeting, suggestedQuestions } from '@/data/assistant';
import { useI18n } from '@/i18n';
import { colors, fontSize, MAX_CONTENT_WIDTH, ms, radius, shadow, spacing, useResponsive } from '@/theme';
import { fontFamily } from '@/theme/fonts';
import type { ChatMessage } from '@/types';
import { getAnswer, getTopicAnswer, typingDelay } from '@/utils/chatEngine';
import { formatTime } from '@/utils/format';

const GREETING_ID = '__greeting__';

function TypingDots() {
  const dots = useState(() => [0, 1, 2].map(() => new Animated.Value(0.3)))[0];
  useEffect(() => {
    const anims = dots.map((d, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 160),
          Animated.timing(d, { toValue: 1, duration: 320, useNativeDriver: true }),
          Animated.timing(d, { toValue: 0.3, duration: 320, useNativeDriver: true }),
        ]),
      ),
    );
    anims.forEach((a) => a.start());
    return () => anims.forEach((a) => a.stop());
  }, [dots]);
  return (
    <View style={styles.dots}>
      {dots.map((d, i) => (
        <Animated.View key={i} style={[styles.dot, { opacity: d }]} />
      ))}
    </View>
  );
}

function BotAvatar() {
  return (
    <View style={styles.botAvatar}>
      <AppText size={16}>🥭</AppText>
    </View>
  );
}

export default function AssistantScreen() {
  const { t, tl, lang } = useI18n();
  const toast = useToast();
  const { chat, addChatMessage, clearChat } = useApp();
  const params = useLocalSearchParams<{ q?: string }>();
  const { gutter, contentWidth } = useResponsive();
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const handledQ = useRef<string | undefined>(undefined);
  const typingRef = useRef(false);

  const send = useCallback(
    (text: string, topicId?: string) => {
      const q = text.trim();
      if (!q || typingRef.current) return;
      addChatMessage('user', q);
      setInput('');
      typingRef.current = true;
      setTyping(true);
      const answer = (topicId ? getTopicAnswer(topicId, lang) : null) ?? getAnswer(q, lang);
      setTimeout(() => {
        addChatMessage('bot', answer);
        typingRef.current = false;
        setTyping(false);
      }, typingDelay(answer));
    },
    [addChatMessage, lang],
  );

  // Question passed from another screen (diagnosis report, variety page…)
  useEffect(() => {
    if (params.q && params.q !== handledQ.current) {
      handledQ.current = params.q;
      send(params.q);
      router.setParams({ q: '' });
    }
  }, [params.q, send]);

  const data = useMemo<ChatMessage[]>(
    () => [{ id: GREETING_ID, role: 'bot', text: tl(chatGreeting), createdAt: chat[0]?.createdAt ?? new Date().toISOString() }, ...chat],
    [chat, tl],
  );

  const bubbleMax = Math.min(contentWidth - gutter * 2 - 48, 520);

  const renderItem = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.msgRow, isUser ? styles.msgRowUser : styles.msgRowBot]}>
        {!isUser ? <BotAvatar /> : null}
        <View style={{ maxWidth: bubbleMax }}>
          <View style={[styles.bubble, isUser ? styles.userBubble : [styles.botBubble, shadow(1)]]}>
            <AppText variant="body" color={isUser ? colors.white : colors.text}>
              {item.text}
            </AppText>
          </View>
          <AppText variant="caption" align={isUser ? 'right' : 'left'} style={styles.time}>
            {formatTime(item.createdAt)}
          </AppText>
        </View>
      </View>
    );
  };

  const footer = (
    <View>
      {typing ? (
        <View style={[styles.msgRow, styles.msgRowBot]}>
          <BotAvatar />
          <View style={[styles.bubble, styles.botBubble, shadow(1)]}>
            <TypingDots />
          </View>
        </View>
      ) : null}
      {chat.length === 0 && !typing ? (
        <View style={styles.suggestBlock}>
          <AppText variant="label" style={styles.suggestTitle}>
            {t('chat_suggestions')}
          </AppText>
          {suggestedQuestions.map((s) => (
            <Pressable
              key={s.id}
              onPress={() => send(tl(s.text), s.id)}
              style={({ pressed }) => [styles.suggestCard, pressed && { opacity: 0.8 }]}
            >
              <Ionicons name="help-circle-outline" size={20} color={colors.primary} />
              <AppText variant="bodySm" color={colors.text} style={styles.flex}>
                {tl(s.text)}
              </AppText>
              <Ionicons name="arrow-forward" size={16} color={colors.textMuted} />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.root}>
        <View style={[styles.constrain, { paddingHorizontal: gutter }]}>
          <View style={styles.header}>
            <View style={styles.headerAvatar}>
              <AppText size={22}>🥭</AppText>
              <View style={styles.online} />
            </View>
            <View style={styles.flex}>
              <AppText variant="h3">{t('chat_title')}</AppText>
              <AppText variant="caption" color={colors.success}>
                {t('chat_status')}
              </AppText>
            </View>
            <IconButton
              icon="trash-outline"
              onPress={() => setConfirmClear(true)}
              disabled={chat.length === 0}
              accessibilityLabel={t('chat_clear')}
            />
          </View>
          <OfflineBanner />
        </View>

        <FlatList
          ref={listRef}
          data={data}
          keyExtractor={(m) => m.id}
          renderItem={renderItem}
          ListFooterComponent={footer}
          contentContainerStyle={[styles.list, styles.constrain, { paddingHorizontal: gutter }]}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        />

        {chat.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickWrap}
            contentContainerStyle={[styles.quick, { paddingHorizontal: gutter }]}
            keyboardShouldPersistTaps="handled"
          >
            {suggestedQuestions.map((s) => (
              <Pressable key={s.id} onPress={() => send(tl(s.text), s.id)} style={styles.quickChip} disabled={typing}>
                <AppText variant="caption" weight="medium" color={colors.primary} numberOfLines={1}>
                  {tl(s.text)}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <View style={[styles.constrain, { paddingHorizontal: gutter }]}>
          <View style={[styles.inputBar, shadow(1)]}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder={t('chat_placeholder')}
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { fontFamily: fontFamily(lang) }]}
              multiline
              maxLength={500}
              onSubmitEditing={() => send(input)}
              submitBehavior="submit"
              returnKeyType="send"
            />
            <Pressable onPress={() => toast(t('chat_voice_soon'), 'mic-outline')} hitSlop={6} style={styles.mic}>
              <Ionicons name="mic-outline" size={22} color={colors.textMuted} />
            </Pressable>
            <Pressable
              onPress={() => send(input)}
              disabled={!input.trim() || typing}
              style={[styles.send, (!input.trim() || typing) && styles.sendDisabled]}
              accessibilityLabel="Send"
            >
              <Ionicons name="send" size={18} color={colors.white} />
            </Pressable>
          </View>
          <AppText variant="caption" align="center" style={styles.disclaimer}>
            {t('chat_disclaimer')}
          </AppText>
        </View>
      </SafeAreaView>

      <ConfirmDialog
        visible={confirmClear}
        title={t('chat_clear')}
        icon="trash-outline"
        destructive
        confirmLabel={t('delete')}
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearChat();
          setConfirmClear(false);
        }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  constrain: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.md },
  headerAvatar: {
    width: ms(46),
    height: ms(46),
    borderRadius: ms(23),
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  online: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.background,
  },
  list: { paddingBottom: spacing.md, flexGrow: 1 },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm, marginBottom: spacing.md },
  msgRowBot: { justifyContent: 'flex-start' },
  msgRowUser: { justifyContent: 'flex-end' },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  bubble: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm + 2, borderRadius: radius.lg },
  botBubble: { backgroundColor: colors.surface, borderBottomLeftRadius: 6 },
  userBubble: { backgroundColor: colors.primary, borderBottomRightRadius: 6 },
  time: { marginTop: 3, marginHorizontal: 4 },
  dots: { flexDirection: 'row', gap: 5, paddingVertical: 6, paddingHorizontal: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  suggestBlock: { marginTop: spacing.sm, gap: spacing.sm },
  suggestTitle: { marginBottom: 2 },
  suggestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickWrap: { flexGrow: 0 },
  quick: { gap: spacing.sm, paddingBottom: spacing.sm },
  quickChip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    maxWidth: 260,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingLeft: spacing.lg,
    paddingRight: 6,
    paddingVertical: 6,
    gap: spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
    maxHeight: 110,
    minHeight: 40,
    paddingTop: 10,
    paddingBottom: 10,
  },
  mic: { height: 40, justifyContent: 'center', paddingHorizontal: 4 },
  send: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: { opacity: 0.4 },
  disclaimer: { marginTop: 6, marginBottom: spacing.sm },
});
