import { Formik, Form } from 'formik';

const CustomFormik = ({ children, initialValues, validationSchema, onSubmit, enableReinitialize }) => {
    return (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          enableReinitialize={enableReinitialize}
          onSubmit={onSubmit}
        >
            {() => (
              <Form>
                {children}
              </Form>
            )}
        </Formik>
    );
};

export default CustomFormik;
