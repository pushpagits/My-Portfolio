import React from 'react';
import { motion } from 'framer-motion';

const Certifications = () => {
    const certifications = [
        {
            title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
            issuer: 'Oracle',
            year: '2025',
            icon: '🏆',
        },
        {
            title: 'Oracle Certified Foundation Associate',
            issuer: 'Oracle',
            year: '2024',
            icon: '🎓',
        },
    ];

    return (
        <section id="certifications" className="section-padding bg-dark relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-center">
                        Certifications & <span className="gradient-text">Achievements</span>
                    </h2>
                    <p className="text-white/60 text-center mb-16 max-w-2xl mx-auto text-lg">
                        Professional certifications and industry recognition
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="glass-card-hover p-6 md:p-8"
                        >
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{cert.icon}</div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold mb-2 text-white">
                                        {cert.title}
                                    </h3>
                                    <p className="text-primary font-semibold mb-1">
                                        {cert.issuer}
                                    </p>
                                    <p className="text-white/60 text-sm">
                                        {cert.year}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
