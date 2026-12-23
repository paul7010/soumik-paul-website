import type { Metadata } from "next";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Biography and professional philosophy of Soumik Paul.",
};

export default function AboutPage() {
  return (
    <>
      <section className={styles.about}>
        <div className={styles.inner}>
          <h1>Soumik Paul is an Electronics and Communication Engineering student at VIT-AP, with experience across engineering, finance, entrepreneurship and leadership.</h1>
          <p>
            Soumik is pursuing a BTech in Electronics and Communication Engineering
            at Vellore Institute of Technology from 2024 to 2028. His work includes
            embedded systems, IoT, electronic systems integration, software
            development and AI applications.
          </p>
          <p>
            He previously worked as a Prototype Developer and Designer at
            TechToGreen Drone and Robotics Private Limited, where he contributed
            to solutions spanning drone operations, precision agriculture,
            crop disease intelligence, soil-health analytics and industrial
            hazard detection.
          </p>
          <p>
            As a Financial Architect at Only Click, he developed financial and
            operational planning models covering revenue forecasting, business
            model evaluation, marketing expenditure, fund utilisation and
            investment readiness.
          </p>
          <p>
            Soumik is interested in electronics, VLSI, research, technology,
            entrepreneurship and building solutions with real-world impact.
          </p>
        </div>
      </section>
    </>
  );
}
