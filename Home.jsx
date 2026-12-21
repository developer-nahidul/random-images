
import Image from './images'
const Home = ({ onImageChange, image }) => 
  {
  return (
    <main className="grid lg:cols-3 sm:cols-1 md:cols-2 ">
      <section className="flex flex-col items-center justify-center">
        <div className="bg-white rounded-lg  p-6 flex flex-1 flex-col items-center justify-center">
          <div id="about">
            <h1 className="text-2xl font-bold text-gray-800 py-2">image Gallery</h1>
            <p className="text-gray-600 py-2">photos.</p>
          </div>
             <button onClick={onImageChange} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ">
              Get Images
            </button>
        </div>

        {image.length > 0 && (
          <div id="gallery" className="grid grid-cols-3 gap-4">
            {image.map((img) => (
              <Image key={img.id} image={img} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Home