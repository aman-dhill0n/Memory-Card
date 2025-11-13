export const Card = ({ card, onClick }) => {
	return (
		<div
			className={`card ${card.isFlipped ? 'Flipped' : ''}`}
			onClick={() => onClick(card)}>
			<div className='card-front'>?</div>
			<div className='card-back'>{card.value}</div>
		</div>
	);
};
