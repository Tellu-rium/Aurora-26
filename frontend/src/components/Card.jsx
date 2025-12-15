export default function Card(props)
{
    const {image,heading,textField}=props;
    return(
        <div className="flex w-[25%] h-[25vh] flex-col bg-[#310061] items-center justify-center rounded-xl lg:gap-2">
            <img src={image} alt="Calendar icon" className="lg:w-15 lg:h-15"/>
            <h3 className="text-white font-bold">{heading}</h3>
            <p className="text-gray-300">{textField}</p>
        </div>
    )
}