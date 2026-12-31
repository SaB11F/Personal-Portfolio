import { Pressable, Text, View } from "react-native";

import { externalLinkProps } from "../../lib/linking";
import { AppIcon } from "../common";
import { META_ICON_COLOR, styles } from "./FragmentCard.style";

function FragmentCard({ isPhone, post }) {
  return (
    <Pressable
      {...externalLinkProps(post.href, { newTab: !post.internal })}
      style={[styles.card, isPhone && styles.cardPhone]}
    >
      {isPhone ? null : <View style={styles.thumb} />}

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text numberOfLines={2} style={styles.title}>
            {post.title}
          </Text>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{post.topic}</Text>
          </View>
        </View>

        <Text numberOfLines={2} style={styles.excerpt}>
          {post.excerpt}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <AppIcon color={META_ICON_COLOR} name="calendar-blank-outline" size={13} />
            <Text style={styles.metaText}>{post.date}</Text>
          </View>
          <View style={styles.metaItem}>
            <AppIcon
              color={META_ICON_COLOR}
              name={post.internal ? "arrow-right" : "arrow-top-right"}
              size={13}
            />
            <Text style={styles.metaText}>
              {post.internal ? "Read post" : "Read on LinkedIn"}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export default FragmentCard;
