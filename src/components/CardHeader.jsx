const CardHeader = ({title, className = ''}) => {
    if (!title) return null;

    return (
        <h5 className={`card-title ${className}`}>
            {title}
        </h5>
    );
};

export default CardHeader;