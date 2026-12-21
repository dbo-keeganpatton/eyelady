// Change the src to our most recent video when a new one drops

export default function FrontPageVideo() {
  return (
    <iframe
      className="w-full h-full"
      src="https://www.youtube.com/embed/A5RKxrDZgUk?si=N44h64us64wdC9kg"
      title="Latest Eyelady Skateboards video"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}
