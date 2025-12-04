const CardImage = ({src, alt}) => {
    if (!src) return null;

    return (
        <img 
            src={src}
            alt={alt || "Card image"}
            className="card-img"
        />
    );
};

export default CardImage;