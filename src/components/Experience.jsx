import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    const timeline = [
        {
            year: '2025',
            title: 'Full Stack Developer Intern',
            company: 'Fourise Software Solutions Pvt. Ltd.',
            description: 'Working on full stack application focused on safety solutions for gated societies. Developing features using modern web technologies and collaborating with cross-functional teams.',
            skills: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
        },
        {
            year: '2025',
            title: 'Associate Software Engineer Intern',
            company: 'Accenture',
            description: 'Worked on insurance domain projects involving policy module development and maintenance. Contributed to enterprise-scale applications as a Packaged App Development Associate.',
            skills: ['Java', 'Spring Boot', 'MySQL', 'JDBC'],
        },
        {
            year: '2022-2026',
            title: 'B.Tech in Information Technology',
            company: 'GH Raisoni College of Engineering and Management, Pune',
            description: 'Pursuing Bachelor of Technology with focus on software development, data structures, algorithms, and full stack web development. CGPA: 7.5',
            skills: ['DSA', 'OOPs', 'DBMS', 'Web Development'],
        },
        {
            year: '2021',
            title: 'Higher Secondary Certificate (HSC)',
            company: 'Maharashtra State Board',
            description: 'Completed HSC with 90.5% marks, building strong foundation in mathematics and science.',
            skills: ['Mathematics', 'Physics', 'Chemistry'],
        },
    ];

    return (
        <section id="experience" className="section-padding bg-dark-lighter relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-center">
                        My <span className="gradient-text">Journey</span>
                    </h2>
                    <p className="text-white/60 text-center mb-16 max-w-2xl mx-auto text-lg">
                        Experience and milestones in my development career
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {timeline.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative mb-12 last:mb-0"
                        >
                            {/* Timeline Line */}
                            {index !== timeline.length - 1 && (
                                <div className="absolute left-8 top-16 w-0.5 h-full bg-gradient-to-b from-primary to-accent opacity-30"></div>
                            )}

                            <div className="flex gap-6 items-start">
                                {/* Year Badge */}
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-sm shadow-lg shadow-primary/30">
                                        {item.year}
                                    </div>
                                </div>

                                {/* Content Card */}
                                <motion.div
                                    className="glass-card-hover p-6 md:p-8 flex-1"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <h3 className="text-2xl font-bold mb-2 text-white">
                                        {item.title}
                                    </h3>
                                    <p className="text-primary font-semibold mb-4">
                                        {item.company}
                                    </p>
                                    <p className="text-white/70 mb-4 leading-relaxed">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {item.skills.map((skill, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 text-sm bg-accent/10 text-accent border border-accent/20 rounded-full"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
