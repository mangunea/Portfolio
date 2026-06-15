import {
  Code2,
  Database,
  Palette
} from "lucide-react";


function Skills() {

    const skillCards = [
,
        {title: "Frontend", icon: <Code2 size={22}/>, skills: ["React", "TailwindCSS", "TypeScript", "XAML"] }, 
        {title: "Backend", icon: <Database size={22}/>, skills: ["Node.js", "Python", "MongoDB"] },
        {title: "Design", icon: <Palette size={22}/>, skills: ["Figma", "Responsive Design", "Krita"] }

    ];

    return(

        <section id="skills" className="relative px-6 py-25 bg-[white] opacity-100">

          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
        >
            <source src="/background.mp4" type="video/mp4" />
        </video>

            <div className="relative z-10 max-w-7xl mx-auto">
            <h2 className="text-5xl font-semibold text-center text-[#536271] mb-15">
                Skills & Technologies</h2>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 px-25">
            {skillCards.map((card, index) => (
                <div key={index} className="border border-gray-200 rounded-2xl p-6 hover:border-grey">
                    <div className="flex text-[#536271] items-center gap-2 mb-1">
                        {card.icon}
                    <h3 className="text-2xl font-semibold mb-2">
                    {card.title}
                    </h3>
                </div>
                    <ul className="space-y-1 text-1xl text-[#536271]">
                        {card.skills.map((skill, i) => (
                            <li key={i}>* {skill}  </li>
                        )
                        )}
                    </ul>
                </div>

            ))}
        </div>

        </div>

        </section>

    );

}

export default Skills;