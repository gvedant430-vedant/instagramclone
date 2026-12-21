import { useState } from "react";
import { FiUser } from "react-icons/fi";

function Avatar({
    src,
    alt="Profile picture",
    size=32,
    hasStory=false,
    onClick,
}){
    const[failedSrc,setFailesSrc]=useState(null);

    const content=(
        <span 
        className={`ig-avatar${hasStory?"ig-avatar-story":""}`}
        style={{width:size,height:size}}
        >
            {src && failedSrc !== src?(
                <img 
                src={src}
                alt={alt}
                onError={()=>setFailesSrc(src)}
                />
            ):(
                <span className="ig-avatar-fallback" role="img"aria-label={alt}>
             <FiUser size={size*0.5} aria-hidden="true"/>
             </span>       
            )}
        </span>
    );

    if(onClick){
        return(
            <button
            type="button"
            className="ig-avatar-button"
            onClick={onClick}
            aria-label={alt}
            >
                {content}
            </button>
        );
    }
    return content;
}

export default Avatar;
