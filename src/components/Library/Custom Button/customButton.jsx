export default function CustomButton({Tag = 'a', link=null, text=null, target=null, ...props}){
    return (
        <Tag {...props} className={`customButton ${props.className}`} href={link} target={target}>{text}</Tag>
    )
}