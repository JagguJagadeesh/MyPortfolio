import { motion } from "framer-motion";
import { useContext } from "react";
import HeroImage from "../assets/myimage.png";
import { ModalContext } from "./ModalContext.jsx";

const HeroImageCard = () => {
    const modalContext = useContext(ModalContext);
    const isModalOpen = modalContext?.isResumeOpen || false;

    return (
        <div className={`relative transition-all duration-300 ${isModalOpen ? 'z-0 opacity-50' : 'z-10'}`}>
            {/* Main Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, rotateX: 15 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                transition={{
                    duration: 1.2,
                    ease: "easeOut",
                    type: "spring",
                    stiffness: 120
                }}
                whileHover={!isModalOpen ? {
                    scale: 1.03,
                    y: -8,
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                } : {}} // Disable hover when modal is open
                className="relative group"
            >
                {/* Arc Reactor Core Glow */}
                <div className="absolute -inset-2 bg-gradient-to-br from-accent-primary/20 via-accent-secondary/10 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-float" />

                {/* Image Container - Arc Reactor Style Frame */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] rounded-2xl overflow-hidden">
                    {/* Outer Frame - Gold Accent */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold via-transparent to-accent-primary rounded-2xl p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Inner Frame */}
                    <div className="absolute inset-1 bg-surface/50 backdrop-blur-sm rounded-xl border border-border/50" />

                    {/* Image */}
                    <div className="relative w-full h-full bg-surface-elevated rounded-xl overflow-hidden">
                        <img
                            src={HeroImage}
                            alt="Jagadeesh Chakali"
                            className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
                        />

                        {/* Scan Line Effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent animate-scan" />

                        {/* Corner Accents */}
                        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gold/50" />
                        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-gold/50" />
                        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-gold/50" />
                        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gold/50" />
                    </div>
                </div>

                {/* Status Badge - Stark Style */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8, type: "spring", stiffness: 200 }}
                    className="absolute -bottom-4 -left-4 bg-surface-elevated border border-border text-text-secondary text-sm font-medium px-4 py-2 rounded-full shadow-lg backdrop-blur-sm"
                >
                    <div className="flex items-center gap-2">
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                        </div>
                        <span className="font-mono">AVAILABLE FOR HIRE</span>
                    </div>
                </motion.div>

                {/* Tech Indicators */}
                <div className="absolute -bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="badge badge-primary">React</div>
                    <div className="badge badge-gold">Node.js</div>
                    <div className="badge badge-primary">TypeScript</div>
                </div>
            </motion.div>
        </div>
    );
};

export default HeroImageCard;