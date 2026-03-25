import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

interface ComparisonItem {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeDate?: string;
  afterDate?: string;
}

interface BeforeAfterSliderProps {
  /** Single item (legacy) */
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeDate?: string;
  afterDate?: string;
  /** Multiple items (new) */
  items?: ComparisonItem[];
  title?: string;
}

const SingleSlider = ({ item }: { item: ComparisonItem }) => {
  const beforeText = item.beforeDate ? `${item.beforeLabel || 'Before'} (${item.beforeDate})` : (item.beforeLabel || 'Before');
  const afterText = item.afterDate ? `${item.afterLabel || 'After'} (${item.afterDate})` : (item.afterLabel || 'After');

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-xl overflow-hidden shadow-lg">
      <ReactCompareSlider
        itemOne={
          <ReactCompareSliderImage
            src={item.beforeImage}
            alt={beforeText}
            className="w-full h-full object-cover"
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={item.afterImage}
            alt={afterText}
            className="w-full h-full object-cover"
          />
        }
        position={50}
        className="aspect-[16/9] md:aspect-auto md:h-[500px]"
        handle={
          <div className="flex flex-col items-center justify-center h-full">
            <div className="w-1 h-full bg-white shadow-lg" />
            <div className="absolute w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="flex gap-1">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-primary border-b-[6px] border-b-transparent" />
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-primary border-b-[6px] border-b-transparent" />
              </div>
            </div>
          </div>
        }
      />
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
        {beforeText}
      </div>
      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
        {afterText}
      </div>
    </div>
  );
};

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  beforeDate,
  afterDate,
  items,
  title = "Orthomosaic Comparison",
}: BeforeAfterSliderProps) => {
  // Build items array: prefer explicit items, fall back to single legacy props
  const allItems: ComparisonItem[] = items && items.length > 0
    ? items
    : beforeImage && afterImage
      ? [{ beforeImage, afterImage, beforeLabel, afterLabel, beforeDate, afterDate }]
      : [];

  if (allItems.length === 0) return null;

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">
          {title}
        </h2>
        <div className="space-y-8">
          {allItems.map((item, index) => (
            <SingleSlider key={index} item={item} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-4 text-center">
          Drag the slider to compare orthomosaic captures from different dates
        </p>
      </div>
    </section>
  );
};

export default BeforeAfterSlider;
