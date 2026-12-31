import { Pressable, Text, View } from "react-native";

import { externalLinkProps } from "../../lib/linking";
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
          <Text style={styles.metaText}>{featured.topic}</Text>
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
          {featured.titleAccent ? (
            <>
              {"\n"}
              <Text style={styles.titleAccent}>{featured.titleAccent}</Text>
            </>
          ) : null}
        </Text>

        <Text style={[styles.dek, isPhone && styles.dekPhone]}>{featured.dek}</Text>

        <Pressable
          {...externalLinkProps(featured.href, { newTab: !featured.internal })}
          style={styles.statusPill}
        >
          <Text style={styles.statusText}>
            {featured.internal ? "Read post" : "Read on LinkedIn"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default BlogHero;
