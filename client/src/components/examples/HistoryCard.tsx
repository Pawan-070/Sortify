import HistoryCard from "../HistoryCard";

export default function HistoryCardExample() {
  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <HistoryCard
        id="1"
        category="recyclable"
        itemName="Plastic Bottle"
        imageUrl="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop"
        timestamp={new Date(Date.now() - 1000 * 60 * 5)}
      />
      <HistoryCard
        id="2"
        category="wet"
        itemName="Apple Core"
        imageUrl="https://images.unsplash.com/photo-1619546952812-adce96b07c9e?w=200&h=200&fit=crop"
        timestamp={new Date(Date.now() - 1000 * 60 * 30)}
      />
      <HistoryCard
        id="3"
        category="dry"
        itemName="Plastic Bag"
        imageUrl="https://images.unsplash.com/photo-1591361795243-0c0e32e66e88?w=200&h=200&fit=crop"
        timestamp={new Date(Date.now() - 1000 * 60 * 60 * 2)}
      />
    </div>
  );
}
