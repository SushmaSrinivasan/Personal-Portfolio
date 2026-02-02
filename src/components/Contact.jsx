import { FaEnvelope } from "react-icons/fa";

function Contact() {
    return (
      <section id="contact">
        <h1><FaEnvelope />Contact</h1>
        <div className="section-content">
        <p>
          Email:{" "}
          <a href="mailto:sushmasrinivasan04@email.com">
            sushmasrinivasan04@gmail.com
          </a>
        </p>
  
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/sushma-srinivasan-30a63296/"
            target="_blank"
          >
            View Profile
          </a>
        </p>
  
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/SushmaSrinivasan"
            target="_blank"
          >
            View Repositories
          </a>
        </p>
        </div>
      </section>
    );
  }
  
  export default Contact;