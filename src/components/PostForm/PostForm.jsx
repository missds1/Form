import React, { useEffect, useState } from "react";
import axios from "axios";
import { Form, Input, Button, Card, message, Typography, Space, Spin } from "antd";

const { Title, Paragraph } = Typography;

export default function PostForm() {
  const [form] = Form.useForm();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://dummyjson.com/posts");
        setPosts(res.data.posts);
      } catch (err) {
        console.error(err);
        message.error("Не удалось загрузить посты ");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const onFinish = async (values) => {
    try {
      const res = await axios.post("https://dummyjson.com/posts/add", {
        title: values.title,
        body: values.body,
        userId: 1,
      });

      message.success(" Пост успешно добавлен!");
      setPosts((prev) => [res.data, ...prev]);

      form.resetFields();
    } catch (err) {
      console.error(err);
      message.error(" Не удалось добавить пост");
    }
  };

  return (
    <div style={styles.container}>
      <Title level={2} style={{ textAlign: "center" }}>
         Список постов
      </Title>

      <Card style={styles.formCard}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Заголовок"
            name="title"
            rules={[
              { required: true, message: "Введите заголовок!" },
            ]}
          >
            <Input placeholder="Введите заголовок" />
          </Form.Item>

          <Form.Item
            label="Текст поста"
            name="body"
            rules={[
              { required: true, message: "Введите текст поста!" },
            ]}
          >
          <Input.TextArea rows={4} placeholder="Введите текст..." />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Добавить пост
          </Button>
        </Form>
      </Card>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {posts.map((post) => (
            <Card key={post.id} title={post.title} variant="outlined">
              <Paragraph>{post.body}</Paragraph>
            </Card>
          ))}
        </Space>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 800, margin: "0 auto", padding: 30 },
  formCard: { marginBottom: 30, boxShadow: "0 2px 8px rgba(0,0,0,0.1)" },
};
