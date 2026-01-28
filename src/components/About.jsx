import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const skills = [
        { category: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript'] },
        { category: 'Frameworks & Libraries', items: ['React.js', 'Node.js', 'Express.js', 'Flask', 'Spring Boot', 'Bootstrap'] },
        { category: 'Databases', items: ['MySQL', 'MongoDB', 'Firebase', 'JDBC'] },
        { category: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Chrome DevTools'] },
        { category: 'Concepts', items: ['OOPs', 'DSA', 'REST APIs', 'MERN Stack', 'Full Stack Dev', 'MVC Architecture'] },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="about" className="section-padding bg-dark-lighter relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-center">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="text-white/60 text-center mb-16 max-w-2xl mx-auto text-lg">
                        Crafting digital experiences with precision and passion
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-8 md:p-12"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-6 gradient-text">
                            Who I Am
                        </h3>
                        <div className="space-y-4 text-white/80 leading-relaxed">
                            <p>
                                Final-year B.Tech (Information Technology) student with strong analytical thinking and a
                                problem-solving mindset. Skilled in full stack web development, foundational programming,
                                and machine learning.
                            </p>
                            <p>
                                Passionate about building real-world software solutions and eager to contribute meaningfully
                                to the tech industry. I specialize in creating responsive, user-friendly applications using
                                the MERN stack and modern development practices.
                            </p>
                            <p>
                                When I'm not coding, you'll find me exploring new technologies, working on innovative projects,
                                or enhancing my skills in data structures and algorithms.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-8 md:p-12"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-6 gradient-text">
                            What I Do
                        </h3>
                        <ul className="space-y-4 text-white/80">
                            <li className="flex items-start">
                                <span className="text-primary mr-3 text-xl">▹</span>
                                <span>Design and develop full stack web applications using MERN stack</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-3 text-xl">▹</span>
                                <span>Build scalable backend systems with RESTful APIs and database integration</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-3 text-xl">▹</span>
                                <span>Implement machine learning models for real-world applications</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-3 text-xl">▹</span>
                                <span>Solve complex problems using data structures and algorithms</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-primary mr-3 text-xl">▹</span>
                                <span>Create responsive, user-friendly interfaces with modern frameworks</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Skills Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="glass-card-hover p-6"
                        >
                            <h4 className="text-xl font-bold mb-4 text-primary">
                                {skillGroup.category}
                            </h4>
                            <ul className="space-y-2">
                                {skillGroup.items.map((skill, idx) => (
                                    <li key={idx} className="text-white/70 flex items-center">
                                        <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
