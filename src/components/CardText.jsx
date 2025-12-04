const CardText = ({text, className = ''}) => {
    if (!text) return null;

    return (
        <p className={`card-text ${className}`}>
            {text}
        </p>
    );
};

export default CardText;