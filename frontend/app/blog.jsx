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
import placeholderContent from "../data/blogContent";
import posts from "../data/posts.generated.json";
import { palette, webEffects } from "../lib/theme";
import { useViewportWidth } from "../lib/useViewportWidth";

const SEO = {
  url: "https://kolednik.com/blog",
  title: "Lab — Rene Kolednik | Notes on engineering & AI systems",
  description:
    "Field notes and long-form writing from Rene Kolednik on full-stack engineering, AI systems, and applied product work.",
};

// Real posts replace the placeholder content once at least one is published.
const blogContent = posts.length
  ? {
      featured: {
        eyebrow: "Latest Post",
        date: posts[0].dateLabel,
        readTime: posts[0].readTime,
        titleLead: posts[0].title,
        titleAccent: "",
        titleTrail: "",
        dek: posts[0].excerpt,
        href: `/blog/${posts[0].slug}`,
        status: "Read post",
      },
      fragments: posts.slice(1).map((post) => ({
        ...post,
        date: post.dateLabel,
        href: `/blog/${post.slug}`,
      })),
    }
  : placeholderContent;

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

            {blogContent.fragments.length > 0 && (
              <>
                <View style={styles.sectionHeaderRow}>
                  <Text
                    accessibilityRole="header"
                    aria-level={2}
                    style={styles.sectionTitle}
                  >
                    Latest Fragments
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
              </>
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
