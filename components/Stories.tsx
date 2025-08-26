import { STORIES } from "@/constants/mock-data";
import { styles } from "@/styles/feed.styles";
import { ScrollView } from "react-native";
import Story from "./story";

const StoriesSection = () => {
  return (
    <ScrollView
      style={styles.storiesContainer}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {STORIES.map((story) => (
        <Story key={story.id} story={story} />
      ))}
    </ScrollView>
  );
};

export default StoriesSection;
