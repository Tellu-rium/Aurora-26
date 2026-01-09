export default function HackthonTeamPage()
{
    return (<div className="flex min-h-screen w-full items-center justify-center bg-zinc-800">
        <div className="flex p-2 rounded-xl flex-col text-white border gap-2">
            <button className="bg-green-500 px-3 py-2 rounded-xl">
                <a href="#">Create a team</a>
            </button>
            <button className="bg-orange-500 px-3 py-2 rounded-xl">
                <a href="#">Join a team</a>
            </button>
        </div>
    </div>);
}