import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center h-[40vh] gap-3 text-white">
        <div className="text-5xl font-bold flex">
          <span>Yogdaan</span>
          <img src="icons/transaction.png" width={50} alt="" className='bg-slate-200 mx-1 rounded-full p-0.5' />
        </div>
        <p>A crowdfunding platform for creators. Get funded by fans support and conquer those dreams. Start Now!</p>
        <div><Link href="/signin">

          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
          </Link>
          <Link href="/about">
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
          </Link></div>
      </div>
      <div className="text-white container mx-auto py-16">
        <h1 className="text-lg text-center my-8">Your supporters can fund your projects</h1>
        <div className="flex gap-5 justify-around">
          <div className="item m-3 flex flex-col justify-center items-center">
            <img className="bg-gray-400 rounded-full p-2 text-black" src="icons/book.png" width={80} alt="" />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are available to help</p>
          </div>
          <div className="item m-3 flex flex-col justify-center items-center">
            <img className="bg-gray-400 rounded-full p-2 text-black" src="icons/coin.gif" width={80} alt="" />
            <p className="font-bold">Start with Contibution</p>
            <p className="text-center">Your fans are available to help</p>
          </div>
          <div className="item m-3 flex flex-col justify-center items-center">
            <img className="bg-gray-400 rounded-full p-2 text-black" src="icons/group.gif" width={80} alt="" />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are available to help</p>
          </div>
        </div>
      </div>
      <div className="bg-slate-100 h-0.5 opacity-10"></div>
      <div className="text-white container mx-auto py-8">
        <h1 className="text-lg text-center my-4">Learn more about us</h1>
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/ojuUnfqnUI0?si=wMUv4DG3ia6Wt4zn"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>

        </div>
      </div>
    </>
  );
}
