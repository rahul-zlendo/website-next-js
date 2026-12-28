const topics = {
    colour: {
        title: 'What can you change in a room?',
        text: 'Try furniture layouts, flooring, paint colours, textures and lighting moods such as sunrise, sunset and night, and compare the options before you buy anything.',
    },
    color: {
        title: 'What can you change in a room?',
        text: 'Try furniture layouts, flooring, paint colors, textures and lighting moods such as sunrise, sunset and night, and compare the options before you buy anything.',
    },
};

export default function RoomStylerGuide({ market }: { market: 'in' | 'global' }) {
    const india = market === 'in';
    const items = [
        {
            title: 'What is AI interior design?',
            text: 'AI interior design uses software to suggest how a room could look. You pick a room and a style, and Room Styler arranges furniture and decor to match, so AI home design starts from your own space.',
        },
        {
            title: 'What can you start from?',
            text: 'Start with an existing room model or upload a photo of your empty space.',
        },
        {
            title: 'Which rooms can you design?',
            text: 'Living rooms, bedrooms, kitchens, home offices and other spaces in your home.',
        },
        {
            title: 'Which interior styles can you try?',
            text: 'Compare looks such as modern, minimalist, boho, industrial, traditional and contemporary.',
        },
        india ? topics.colour : topics.color,
        {
            title: 'How do you compare ideas?',
            text: 'Apply a different style to the same room, adjust individual items, then generate an image of the version you want to discuss with your family or designer.',
        },
    ];

    return (
        <section className="py-16 bg-white border-t border-slate-100">
            <div className="container-custom px-6 max-w-5xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-black text-center text-zlendo-grey-dark mb-10">
                    {india ? 'AI interior design for Indian homes' : 'AI interior design: what you can do'}
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {items.map((item) => (
                        <div key={item.title}>
                            <h3 className="text-xl font-black text-zlendo-grey-dark mb-2">{item.title}</h3>
                            <p className="text-slate-600 font-medium leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
