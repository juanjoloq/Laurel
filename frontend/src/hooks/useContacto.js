import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const API_URL = "http://localhost:5000/api/contacto";

export const useContacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [errores, setErrores] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validación sencilla
  const validarFormulario = () => {
    const tempErrors = {};

    if (!formData.nombre.trim()) {
      tempErrors.nombre = "El nombre es obligatorio";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "El correo es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Correo no válido";
    }

    if (!formData.mensaje.trim()) {
      tempErrors.mensaje = "El mensaje es obligatorio";
    }

    setErrores(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const onChangeInputs = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validación en tiempo real (opcional)
    setErrores((prevErrors) => {
      const newErrors = { ...prevErrors };
      if (value.trim() === "") {
        newErrors[name] = `El ${name} es obligatorio`;
      } else {
        delete newErrors[name];
      }
      return newErrors;
    });
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) {
      Swal.fire({
        title: "Formulario inválido",
        text: "Por favor completa correctamente los campos",
        icon: "error",
        background: "#272727",
        color: "#c9c9c9",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(API_URL, formData);
      Swal.fire({
        title: "Mensaje enviado",
        text: "Gracias por contactarnos",
        icon: "success",
        background: "#272727",
        color: "#c9c9c9",
      });
      setFormData({ nombre: "", email: "", mensaje: "" });
      setErrores({});
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "No se pudo enviar el mensaje",
        icon: "error",
        background: "#272727",
        color: "#c9c9c9",
      });
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    onChangeInputs,
    errores,
    enviarMensaje,
    isSubmitting,
  };
};
