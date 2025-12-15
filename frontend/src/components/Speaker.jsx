import linkedInIcon from "/lkdin.png"

export default function Speaker(props)
{
    const {speakerBio,speakerOverview,speakerLinkedIn,speakerImg}=props;
    
    return(
        <div className="flex w-[65%] rounded-xl gap-[5%] lg:mt-18 justify-center items-center">
            <img src={speakerImg} alt="speaker1 image" className="flex text-white w-48 sm:w-56 h-48 sm:h-56 my-[4%] rounded-[100%] border border-[#4A288F] border-3"/>
            <div className="flex flex-col lg:w-2/3 text-center lg:text-left text-[#FFFF] bg-[#310061] lg:p-10 rounded-xl">
                    <h2 className="text-3xl sm:text-4xl font-semibold mb-2">
                        Arpan Garg
                    </h2>
                    <p className="text-base sm:text-lg" dangerouslySetInnerHTML={{__html : speakerBio}}></p>
                    <p className="mt-6 text-sm sm:text-base leading-7">{speakerOverview}</p>
                    <a
                        href={speakerLinkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex justify-center items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#7102E0] hover:bg-[#9026FF] transition text-sm font-medium shadow-lg"
                    >
                        <img src={linkedInIcon} alt="LinkedIn" className="w-5 h-5" />
                        Connect on LinkedIn
                    </a>
            </div>
        </div>
    );
}