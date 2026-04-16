import ButtonDots from "../Button Dots/buttonDots";

export default function CustomButton({Tag = 'a', link=null, text=null, target=null, dotsDirection='bottom', ...props}){
    return (
        <Tag {...props} className={`customButton unselectable ${props.className}`} href={link} target={target}><span>{text}</span><ButtonDots direction={dotsDirection} color="#fff" /></Tag>
    )
}