import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import Head from "expo-router/head";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SectionNav } from "../components/navigation";
import {
  ContactSection,
  ExperienceSection,
  HeroSection,
  HighlightsSection,
  PhotoRingSection,
  SkillsSection
} from "../components/sections";
import portfolioContent from "../data/portfolioContent";
import { palette, webEffects } from "../lib/theme";
import { useViewportWidth } from "../lib/useViewportWidth";

// Poll for the target section to mount instead of guessing a delay.
const SCROLL_RETRY_MS = 50;
const MAX_SCROLL_ATTEMPTS = 40; // ~2s before giving up

const SEO = {
  url: "https://kolednik.com/",
  title: "Rene Kolednik | Full-Stack Software Engineer",
  description:
    "Portfolio of Rene Kolednik, a full-stack software engineer building MERN applications, AI systems, scalable backend services, and real-world engineering products.",
  keywords:
    "Rene Kolednik, full-stack software engineer, MERN developer, AI systems, portfolio, backend, React, Node.js"
};

function HomeScreen() {
  const scrollViewRef = useRef(null);
  const pageRef = useRef(null);
  const sectionNodes = useRef({});
  const router = useRouter();
  const { section } = useLocalSearchParams();
  const width = useViewportWidth();
  const isWide = width >= 1024;
  const isPhone = width < 640;

  const handleNavigate = useCallback(
    (key) => {
      if (key === "blog") {
        router.push("/blog");
        return;
      }

      // Measured on demand: onLayout does not fire when a section merely moves
      // because something above it changed height, so cached offsets go stale.
      sectionNodes.current[key]?.measureLayout(pageRef.current, (_x, y) => {
        scrollViewRef.current?.scrollTo({
          y: Math.max(0, y - 12),
          animated: true
        });
      });
    },
    [router]
  );

  // Arriving from the blog with /?section=<key>: wait for the target section
  // to mount rather than guessing a delay, then drop the param so a
  // reload doesn't yank the user back down the page.
  //
  // The param is cleared with history.replaceState rather than router.replace:
  // a router navigation re-renders the screen and resets the ScrollView back to
  // the top, which cancels the scroll we just started.
  useEffect(() => {
    if (typeof section !== "string" || !section) {
      return undefined;
    }

    let timer;
    let attempts = 0;
    let cancelled = false;

    const clearSectionParam = () => {
      if (Platform.OS === "web" && typeof window !== "undefined") {
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname
        );
      }
    };

    const attemptScroll = () => {
      if (cancelled) {
        return;
      }

      const isRegistered = sectionNodes.current[section] != null;

      if (isRegistered) {
        handleNavigate(section);
        clearSectionParam();
        return;
      }

      if (attempts >= MAX_SCROLL_ATTEMPTS) {
        clearSectionParam();
        return;
      }

      attempts += 1;
      timer = setTimeout(attemptScroll, SCROLL_RETRY_MS);
    };

    timer = setTimeout(attemptScroll, SCROLL_RETRY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [section, handleNavigate]);

  return (
    <>
      <Stack.Screen options={{ title: SEO.title }} />
      <Head>
        <title>{SEO.title}</title>
        <meta content={SEO.description} name="description" />
        <meta content="Rene Kolednik" name="author" />
        <meta content={SEO.keywords} name="keywords" />
        <meta content="index,follow" name="robots" />
        <link href={SEO.url} rel="canonical" />
        <meta content="website" property="og:type" />
        <meta content="Rene Kolednik Portfolio" property="og:site_name" />
        <meta content={SEO.title} property="og:title" />
        <meta content={SEO.description} property="og:description" />
        <meta content={SEO.url} property="og:url" />
        <meta content="summary" name="twitter:card" />
        <meta content={SEO.title} name="twitter:title" />
        <meta content={SEO.description} name="twitter:description" />
      </Head>

      <SafeAreaView style={[styles.safeArea, webEffects.meshBackground]}>
        <StatusBar style="dark" />

        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          stickyHeaderIndices={[0]}
        >
          <View style={styles.navWrapper}>
            <SectionNav isWide={isWide} onNavigate={handleNavigate} />
          </View>

          <View
            ref={pageRef}
            role="main"
            style={[styles.page, isPhone && styles.pagePhone]}
          >
            <View
              ref={(node) => {
                sectionNodes.current.orbit = node;
              }}
            >
              <HeroSection
                hero={portfolioContent.hero}
                isPhone={isPhone}
                isWide={isWide}
                onJourneyPress={() => handleNavigate("experience")}
                onTalkPress={() => handleNavigate("contact")}
                projects={portfolioContent.projects}
              />
            </View>

            <View style={styles.memoryGap}>
              <PhotoRingSection />
            </View>

            <View
              ref={(node) => {
                sectionNodes.current.experience = node;
              }}
              style={[styles.photoRingExitGap, isPhone && styles.photoRingExitGapPhone]}
            >
              <ExperienceSection experience={portfolioContent.experience} />
            </View>

            <View
              ref={(node) => {
                sectionNodes.current.skills = node;
              }}
              style={[styles.sectionGap, isPhone && styles.sectionGapPhone]}
            >
              <SkillsSection isWide={isWide} skills={portfolioContent.skills} />
            </View>

            <View
              ref={(node) => {
                sectionNodes.current.education = node;
              }}
              style={[styles.sectionGap, isPhone && styles.sectionGapPhone]}
            >
              <HighlightsSection education={portfolioContent.education} />
            </View>

            <View
              ref={(node) => {
                sectionNodes.current.contact = node;
              }}
              style={[styles.sectionGap, isPhone && styles.sectionGapPhone]}
            >
              <ContactSection contact={portfolioContent.contact} isPhone={isPhone} isWide={isWide} />
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Rene Kolednik. Engineered for the future.
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    position: "relative",
    backgroundColor: palette.canvas
  },
  scrollContent: {
    position: "relative",
    zIndex: 1,
    paddingBottom: 48,
    // Clip, not hidden: tabbing to an off-screen card must not be able to
    // scroll the whole page sideways.
    ...(Platform.OS === "web" ? { overflowX: "clip" } : {})
  },
  navWrapper: {
    paddingHorizontal: 18,
    backgroundColor: "rgba(255, 255, 255, 0.42)",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(152, 37, 152, 0.08)",
    ...(Platform.OS === "web"
      ? {
          backdropFilter: "blur(14px)"
        }
      : {})
  },
  page: {
    width: "100%",
    maxWidth: 1480,
    alignSelf: "center",
    paddingHorizontal: 8
  },
  pagePhone: {
    paddingHorizontal: 16
  },
  sectionGap: {
    marginTop: 110
  },
  sectionGapPhone: {
    marginTop: 64
  },
  photoRingExitGap: {
    marginTop: 72
  },
  photoRingExitGapPhone: {
    marginTop: 48
  },
  memoryGap: {
    marginTop: 2
  },
  footer: {
    paddingTop: 24,
    alignItems: "center"
  },
  footerText: {
    // >= 4.5:1 on the canvas background for WCAG AA small text
    color: "rgba(21, 23, 61, 0.64)",
    fontSize: 12
  }
});

export default HomeScreen;
