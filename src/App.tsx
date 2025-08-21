import Carousel from "./components/Carousel/Carousel";

export default function App() {
  const carouselItems = [
    <img
      key="1"
      src="https://images.unsplash.com/photo-1755282464755-ef4e95c6bae1"
      alt="Slide 1"
      className="w-full h-64 object-cover"
    />,
    <img
      key="3"
      src="https://images.unsplash.com/photo-1618143336431-06143b6747e3"
      alt="Slide 3"
      className="w-full h-64 object-cover"
    />
  ];
  return (
    <div className="p-8 bg-white min-h-screen flex flex-col items-center gap-6">
      <h2 className="text-2xl font-semibold text-gray-900">Carousel</h2>
      <Carousel items={carouselItems} autoSlide={true} autoSlideInterval={5000} />
    </div>
  );
}
