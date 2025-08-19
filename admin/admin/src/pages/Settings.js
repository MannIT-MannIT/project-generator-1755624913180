import React from 'react';
        import { Form, Input, Button } from 'antd';

        export default function Settings() {
          const [form] = Form.useForm();
          const onFinish = values => {
            // Save settings logic here
          };
          return (
            <Form form={form} layout="vertical" onFinish={onFinish} style={{ maxWidth: 400 }}>
              <Form.Item label="Site Title" name="siteTitle" rules={[{ required: true }]}>
                <Input placeholder="Enter site title" />
              </Form.Item>
              <Form.Item label="Admin Email" name="adminEmail" rules={[{ required: true, type: 'email' }]}>
                <Input placeholder="Enter admin email" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit">Save Settings</Button>
              </Form.Item>
            </Form>
          );
        }