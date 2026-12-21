

const Image = ({ image }) => {
  return (
    <article className="bg-white rounded-lg">

      <div className="">

        <img src={image.urls.regular} className=""/>
      </div>
        <div className="p-4">

          <p className="text-sm text-gray-500">Photo by {image.user.name}</p>

        </div>
    </article>
  )
}

export default Image