const FormField = ({ field, formik }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      {field.type === "textarea" ? (
        <textarea
          name={field.name}
          placeholder={field.placeholder}
          value={formik.values[field.name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="authInput"
          rows={5}
        /> 
      ) : field.type === "select" ? (
        <select
          name={field.name}
          value={formik.values[field.name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="authInput"
        >
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select> 
      ) : (
        <input
          type={field.type}
          name={field.name}
          placeholder={field.placeholder}
          value={formik.values[field.name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className="authInput"
        />
      )}

      {formik.touched[field.name] && formik.errors[field.name] && (
        <p className="errorText">{formik.errors[field.name]}</p>
      )}
    </div>
  );
};

export default FormField;