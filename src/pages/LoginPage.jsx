import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Card, Form, Input, Button, Typography, Alert } from "antd";
import { useTranslation } from "react-i18next";
import { login } from "../features/authSlice/authSlice";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      navigate("/invoices", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = (values) => {
    dispatch(login(values));
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Typography.Title level={3} className={styles.title}>
          {t("login")}
        </Typography.Title>

        <Typography.Text className={styles.subtitle}>
          {t("loginSubtitle")}
        </Typography.Text>

        {error && (
          <Alert
            className={styles.error}
            type="error"
            message={error}
            showIcon
          />
        )}

        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            email: "devmelauser@yopmail.com",
            password: "Work123???",
          }}
          className={styles.form}
          validateTrigger="onBlur"
        >
          <Form.Item
            name="email"
            label={t("email")}
            rules={[
              {
                required: true,
                message: t("emailRequired"),
              },
              {
                type: "email",
                message: t("emailInvalid"),
              },
              {
                max: 50,
                message: t("emailMaxLength"),
              },
              {
                pattern: /^\S+@\S+\.\S+$/,
                message: t("emailNoSpaces"),
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label={t("password")}
            rules={[
              {
                required: true,
                message: t("passwordRequired"),
              },
              {
                min: 8,
                message: t("passwordMinLength"),
              },
              {
                max: 64,
                message: t("passwordMaxLength"),
              },
              {
                pattern:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,64}$/,
                message: t("passwordComplexity"),
              },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className={styles.loginButton}
            >
              {t("login")}
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
