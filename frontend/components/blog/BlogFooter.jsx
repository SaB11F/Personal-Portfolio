import { Pressable, Text, View } from "react-native";

import { externalLinkProps } from "../../lib/linking";
import { styles } from "./BlogFooter.style";

const LINKS = [
  { label: "GitHub", href: "https://github.com/SaB11F" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rene-kolednik/" },
];

function BlogFooter({ isPhone }) {
  return (
    <View role="contentinfo" style={styles.footer}>
      <View style={[styles.inner, isPhone && styles.innerPhone]}>
        <View>
          <Text style={styles.brand}>
            Rene Kolednik <Text style={styles.brandDot}>.</Text>
          </Text>
          <Text style={styles.tagline}>
            © Rene Kolednik · Engineered for the future.
          </Text>
        </View>

        <View style={styles.links}>
          {LINKS.map((link) => (
            <Pressable key={link.label} {...externalLinkProps(link.href)}>
              <Text style={styles.linkText}>{link.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

export default BlogFooter;
