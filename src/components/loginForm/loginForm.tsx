import Input from "../Input/Input.tsx";
import {LoginFormComponent, Title} from "./styles.ts";
import Button from "../Button/Button.tsx";
import {useFormik} from "formik";
import type {LoginFormValues} from "./types.ts";
import * as Yup from "yup";

const LoginForm = () => {
    const shema = Yup.object().shape({
        email: Yup
            .string()
            .required("Field email is required")
            .email("Field is type email")
            .max(20, 'Max 20 symbols')
            .min(10, 'Min 10 symbols')
            .typeError("Email must be string"),
        password: Yup
            .number()
            .required("Field password is required")
            .test('Check max', 'Max 20 symbols', (value) => value.toString().length <= 20)
            .typeError("Password must be number"),

    })

    const formik = useFormik({
        initialValues: {
            email: '',
            password: ''
        } as LoginFormValues,
        onSubmit: (values: LoginFormValues) => {
            console.log(values);
        },
        validationSchema: shema,
        validateOnChange: false
    })
    console.log(formik);

    return (
        <LoginFormComponent onSubmit={formik.handleSubmit}>
            <Title>Login Form</Title>
            <Input
                name="email"
                label=" Email"
                placeholder=" Enter your Email"
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.errors.email}
            />
            <Input
                name="password"
                label=" Password"
                placeholder=" Enter your Password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                error={formik.errors.password}
            />

            <Button type="submit" name="Login"/>
        </LoginFormComponent>
    );
}

export default LoginForm;