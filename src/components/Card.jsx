import CardImage from './CardImage';
import CardBody from './CardBody';
import CardText from './CardText';
import CardHeader from './CardHeader';
import CardButton from './CardButton';
import './Card.css';

const Card = ({
    imageSrc, 
    imageAlt, 
    title,
    text,
    buttonText,
    buttonLink,
    buttonOnClick,
    children,
    className = ""
}) => {
    return (
        <div className={`card ${className}`}>
            <CardImage src={imageSrc} alt={imageAlt}/>
            <CardBody>
                <CardHeader title={title}/>
                <CardText text={text}/> 
                {children && <div className='card-content'>{children}</div>}
                <CardButton 
                    text={buttonText}
                    link={buttonLink}
                    onClick={buttonOnClick}
                />
            </CardBody>
        </div>
    );
};

export default Card;