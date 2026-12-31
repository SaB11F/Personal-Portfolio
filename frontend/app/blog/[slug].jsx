import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";
import Head from "expo-router/head";
import { StatusBar } from "expo-status-bar";
import { createElement, useCallback } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BlogFooter } from "../../components/blog";
import { SectionNav } from "../../components/navigation";
import posts from "../../data/posts.generated.json";
import { palette, webEffects } from "../../lib/theme";
import { useViewportWidth } from "../../lib/useViewportWidth";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

const FONT = Platform.OS === "web" ? "Space Grotesk, sans-serif" : undefined;

function PostScreen() {
  const { slug } = useLocalSearchParams();
  const post = posts.find((item) => item.slug === slug);
  const width = useViewportWidth();
  const isWide = width >= 1024;
  const isPhone = width < 640;
  const router = useRouter();

  const handleNavigate = useCallback(
    (key) => {
      if (key === "blog") {
        router.push("/blog");
        return;
      }
      router.push({ pathname: "/", params: { section: key } });
    },
    [router]
  );

  if (!post) {
    return (
      <View style={styles.missing}>
        <Text style={styles.title}>Post not found</Text>
        <Link href="/blog" style={styles.back}>
          ← All posts
        </Link>
      </View>
    );
  }

  const url = `https://kolednik.com/blog/${post.slug}`;
  const pageTitle = `${post.title} — Rene Kolednik`;

  return (
    <>
      <Stack.Screen options={{ title: pageTitle }} />
      <Head>
        <title>{pageTitle}</title>
        <meta content={post.excerpt} name="description" />
        <meta content="Rene Kolednik" name="author" />
        <link href={url} rel="canonical" />
        <meta content="article" property="og:type" />
        <meta content={post.title} property="og:title" />
        <meta content={post.excerpt} property="og:description" />
        <meta content={url} property="og:url" />
        <meta content={post.date} property="article:published_time" />
      </Head>

      <SafeAreaView style={[styles.safeArea, webEffects.meshBackground]}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}
        >
          <View style={styles.navWrapper}>
            <SectionNav isWide={isWide} onNavigate={handleNavigate} />
          </View>

          <View role="main" style={[styles.page, isPhone && styles.pagePhone]}>
            <Link href="/blog" style={styles.back}>
              ← All posts
            </Link>
            <Text style={styles.meta}>
              {post.dateLabel} · {post.readTime} · {post.topic}
            </Text>
            <Text
              accessibilityRole="header"
              aria-level={1}
              style={[styles.title, isPhone && styles.titlePhone]}
            >
              {post.title}
            </Text>
            {Platform.OS === "web" ? (
              createElement("article", {
                className: "post-body",
                dangerouslySetInnerHTML: { __html: post.html },
              })
            ) : (
              <Text style={styles.fallback}>{post.excerpt}</Text>
            )}
          </View>

          <BlogFooter isPhone={isPhone} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.canvas,
  },
  scrollContent: {
    position: "relative",
    zIndex: 1,
  },
  navWrapper: {
    paddingHorizontal: 18,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(152, 37, 152, 0.08)",
    ...(Platform.OS === "web" ? { backdropFilter: "blur(14px)" } : {}),
  },
  page: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 72,
  },
  pagePhone: {
    paddingHorizontal: 18,
    paddingTop: 28,
  },
  back: {
    color: palette.purple,
    fontWeight: "700",
    fontFamily: FONT,
    marginBottom: 24,
  },
  meta: {
    color: palette.muted,
    fontSize: 14,
    marginBottom: 10,
  },
  title: {
    color: palette.navy,
    fontSize: 44,
    lineHeight: 50,
    fontWeight: "800",
    letterSpacing: -1.4,
    fontFamily: FONT,
    marginBottom: 28,
  },
  titlePhone: {
    fontSize: 32,
    lineHeight: 38,
  },
  fallback: {
    color: palette.text,
    fontSize: 17,
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
});

export default PostScreen;
