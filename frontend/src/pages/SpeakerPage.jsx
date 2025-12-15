import starrySky from "/starry_sky.jpg"
import Speaker from "../components/Speaker"
import speaker1 from "/speaker1.jpeg"
import locationIcon from "/location.png"
import clockIcon from "/clock.png"
import calendarIcon from "/calendar.png"
import Card from "../components/Card"

export default function SpeakerPage(props)
{
    return(
    <div className="flex flex-col items-center justify-center w-full min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden" style={{backgroundImage : `url(${starrySky})`}}>
        <h1 className="flex text-6xl font-bold text-zinc-300 mb-[1%]">SPEAKERS PAGE</h1>
        <span className="flex text-zinc-300 text-4xl">Some text</span>
        <Speaker
            speakerBio={`
            Co-founder & CTO of <strong>Exa Protocol</strong> <br />
            Ex-Product Head at <strong>Coding Ninjas</strong> <br />
            Two-time <strong>SIH Winner</strong>`}
            
            speakerOverview={`
            Learn the secrets of product development and innovation from a
            visionary entrepreneur. Explore how to brainstorm, validate ideas,
            and build impactful products that create real-world value.`}

            speakerLinkedIn={"https://www.linkedin.com/in/arpansac/"}

            speakerImg={speaker1}

            />
        <div className="flex w-full lg:mt-18 justify-center lg:p-6 lg:gap-12">
                <Card image={calendarIcon} heading="Date" textField="25th January 2026"/>
                <Card image={clockIcon} heading="Time" textField="4:40pm"/>
                <Card image={locationIcon} heading="Venue" textField="MV Seminar Hall"/>
        </div>
    </div>
    )
}