import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import WireframeGlobe from "./WireframeGlobe";
import { styles } from "./BlogHero.style";

function BlogHero({ featured, isPhone, isWide }) {
  return (
    <View style={[styles.wrapper, isPhone && styles.wrapperPhone]}>
      <View
        pointerEvents="none"
        style={[styles.globeWrap, isPhone && styles.globeWrapPhone]}
      >
        <WireframeGlobe size={isWide ? 500 : isPhone ? 340 : 420} />
      </View>

      <View style={styles.content}>
        <View style={styles.eyebrowRow}>
          <View style={styles.eyebrowLine} />
          <Text style={styles.eyebrow}>{featured.eyebrow}</Text>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{featured.date}</Text>
          <View style={styles.metaDot} />
          <Text style={styles.metaText}>{featured.readTime}</Text>
        </View>

        <Text
          accessibilityRole="header"
          aria-level={1}
          style={[
            styles.title,
            !isWide && styles.titleCompact,
            isPhone && styles.titlePhone,
          ]}
        >
          {featured.titleLead}
          {featured.titleAccent ? "\n" : null}
          <Text style={styles.titleAccent}>{featured.titleAccent}</Text>
          <Text>{featured.titleTrail}</Text>
        </Text>

        <Text style={[styles.dek, isPhone && styles.dekPhone]}>{featured.dek}</Text>

        {featured.href ? (
          <Link asChild href={featured.href}>
            <Pressable accessibilityRole="link" style={styles.statusPill}>
              <Text style={styles.statusText}>{featured.status}</Text>
            </Pressable>
          </Link>
        ) : (
          <View style={styles.statusPill}>
            <Text style={styles.statusText}>{featured.status}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default BlogHero;
