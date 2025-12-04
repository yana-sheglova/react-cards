import Card from "./Card"

const CardCompact = ({
    title,
    text,
    buttonText = 'Read more',
    ...props
}) => {
    return (
        <Card 
            title={title}
            text={text}
            buttonText={buttonText}
            className="card-compact"
            {...props}
        />
    );
};

export default CardCompact;