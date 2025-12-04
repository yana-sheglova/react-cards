const CardButton = ({
    text = "Go somewhere", 
    link = '#',
    className = '',
    onClick
}) => {
    const handleClick = (e) => {
        if (link === '#') {
            e.preventDefault();
        }
        if (onClick) {
            onClick();
        }
    };

    return (
        <a
            href={link}
            className={`card-btn ${className}`}
            onClick={handleClick}
        >
            {text}
        </a>
    );
};

export default CardButton;