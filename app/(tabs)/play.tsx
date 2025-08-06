export default function PlayScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');

  {/* Reels Feed */}
  <>
  <FlatList
    data={filteredReels}
    renderItem={renderReel}
    keyExtractor={(item) => item.id}
    pagingEnabled
    showsVerticalScrollIndicator={false}
    snapToInterval={height - 140}
    decelerationRate="fast"
    snapToAlignment="start"
    onMomentumScrollEnd={(event) => {
      const index = Math.round(event.nativeEvent.contentOffset.y / height);
      setCurrentIndex(index);
    }}
  />
  <ProductsModal />
  </>
}