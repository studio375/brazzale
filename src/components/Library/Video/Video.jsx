export default function Video({src}) {
    return (
        <>
            <video autoPlay loop muted style={{width: '100%', height: 'auto'}}> 
                <source src={src} type="video/mp4" />
            </video>
        </>
    );
}