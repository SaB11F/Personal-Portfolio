import { Stack, useRouter } from "expo-router";
import Head from "expo-router/head";
import { StatusBar } from "expo-status-bar";
import { useCallback } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BlogFooter, BlogHero, FragmentCard } from "../components/blog";
import { SectionNav } from "../components/navigation";
import linkedinContent from "../data/blogContent";
import syncedLinkedinPosts from "../data/linkedinSynced.json";
import sitePosts from "../data/posts.generated.json";
import { palette, webEffects } from "../lib/theme";
import { useViewportWidth } from "../lib/useViewportWidth";

const SEO = {
  url: "https://kolednik.com/blog",
  title: "Lab — Rene Kolednik | Notes on engineering & AI systems",
  description:
    "LinkedIn posts from Rene Kolednik on AI agents, engineering, and the projects and events behind them.",
};

// One list, newest first: posts written for this site (Markdown in
// content/posts, opened here) and LinkedIn posts (opened on LinkedIn).
const linkedinPosts = [
  {
    slug: "linkedin-featured",
    title: `${linkedinContent.featured.titleLead} ${linkedinContent.featured.titleAccent}`,
    titleLead: linkedinContent.featured.titleLead,
    titleAccent: linkedinContent.featured.titleAccent,
    excerpt: linkedinContent.featured.dek,
    topic: linkedinContent.featured.topic,
    date: linkedinContent.featured.date,
    href: linkedinContent.featured.href,
  },
  ...linkedinContent.fragments,
  // Added daily by scripts/linkedin-sync.mjs.
  ...syncedLinkedinPosts,
].map((post) => ({ ...post, internal: false, sortKey: Date.parse(post.date) }));

const allPosts = [
  ...sitePosts.map((post) => ({
    ...post,
    date: post.dateLabel,
    href: `/blog/${post.slug}`,
    internal: true,
    sortKey: Date.parse(`${post.date}T00:00:00Z`),
  })),
  ...linkedinPosts,
].sort((a, b) => b.sortKey - a.sortKey);

const [latest, ...rest] = allPosts;
const hasSitePosts = sitePosts.length > 0;

const blogContent = {
  featured: {
    eyebrow: latest.internal ? "Latest post" : linkedinContent.featured.eyebrow,
    date: latest.date,
    topic: latest.topic,
    titleLead: latest.titleLead ?? latest.title,
    titleAccent: latest.titleAccent ?? "",
    dek: latest.excerpt,
    href: latest.href,
    internal: latest.internal,
  },
  fragments: rest,
  listTitle: hasSitePosts ? "More posts" : "More LinkedIn posts",
};

function BlogScreen() {
  const width = useViewportWidth();
  const isWide = width >= 1024;
  const isPhone = width < 640;
  const router = useRouter();

  // The blog reuses the homepage nav; section links route back home and the
  // homepage scrolls to the requested section via the ?section= param.
  const handleNavigate = useCallback(
    (key) => {
      if (key === "blog") {
        return;
      }

      router.push({ pathname: "/", params: { section: key } });
    },
    [router]
  );

  return (
    <>
      <Stack.Screen options={{ title: SEO.title }} />
      <Head>
        <title>{SEO.title}</title>
        <meta content={SEO.description} name="description" />
        <meta content="Rene Kolednik" name="author" />
        <meta content="index,follow" name="robots" />
        <link href={SEO.url} rel="canonical" />
        <meta content="website" property="og:type" />
        <meta content={SEO.title} property="og:title" />
        <meta content={SEO.description} property="og:description" />
        <meta content={SEO.url} property="og:url" />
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
            <BlogHero
              featured={blogContent.featured}
              isPhone={isPhone}
              isWide={isWide}
            />

            <View style={styles.sectionHeaderRow}>
              <Text
                accessibilityRole="header"
                aria-level={2}
                style={styles.sectionTitle}
              >
                {blogContent.listTitle}
              </Text>
            </View>

            <View style={styles.cardsList}>
              {blogContent.fragments.map((post) => (
                <FragmentCard
                  isPhone={isPhone}
                  key={post.slug}
                  post={post}
                />
              ))}
            </View>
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
    position: "relative",
    backgroundColor: palette.canvas,
  },
  scrollContent: {
    position: "relative",
    zIndex: 1,
    paddingBottom: 0,
  },
  navWrapper: {
    paddingHorizontal: 18,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(152, 37, 152, 0.08)",
    ...(Platform.OS === "web"
      ? {
          backdropFilter: "blur(14px)",
        }
      : {}),
  },
  page: {
    paddingBottom: 56,
    width: "100%",
    maxWidth: 1120,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  pagePhone: {
    paddingHorizontal: 18,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    marginTop: 8,
    marginBottom: 22,
  },
  sectionTitle: {
    color: palette.navy,
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.9,
    fontFamily: Platform.OS === "web" ? "Space Grotesk, sans-serif" : undefined,
  },
  cardsList: {
    gap: 18,
  },
});

export default BlogScreen;
