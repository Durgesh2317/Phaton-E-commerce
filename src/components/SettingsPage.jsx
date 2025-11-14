import React, { useState } from "react";
import { Upload } from "lucide-react";

const Card = ({ children, className }) => (
  <div className={`bg-white shadow rounded-lg p-4 ${className || ""}`}>{children}</div>
);

const CardContent = ({ children, className }) => (
  <div className={`p-2 ${className || ""}`}>{children}</div>
);

const Tabs = ({ children, className }) => (
  <div className={`w-full ${className || ""}`}>{children}</div>
);

const TabsList = ({ children, className }) => (
  <div className={`flex gap-2 border-b ${className || ""}`}>{children}</div>
);

const TabsTrigger = ({ children, className, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium rounded-t-lg ${
      active
        ? "bg-white text-blue-600 border-b-2 border-blue-600"
        : "text-gray-500 hover:text-gray-700"
    } ${className || ""}`}
  >
    {children}
  </button>
);

const TabsContent = ({ children, active, className }) =>
  active ? <div className={`p-4 ${className || ""}`}>{children}</div> : null;

const Input = ({ className, ...props }) => (
  <input {...props} className={`w-full px-3 py-2 border rounded-lg ${className || ""}`} />
);

const Label = ({ children }) => (
  <label className="block text-sm font-medium mb-1">{children}</label>
);

const Switch = () => <input type="checkbox" className="toggle-checkbox" />;

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <main className="p-4 md:p-6 lg:p-8 overflow-y-auto">
      <h2 className="text-gray-700 mb-4">Manage your Platform configuration and Preferences</h2>
      <Tabs>
        <TabsList className="w-full flex flex-wrap gap-2 mb-6">
          <TabsTrigger active={activeTab === "general"} onClick={() => setActiveTab("general")}>
            🖥️ General Configuration
          </TabsTrigger>
          <TabsTrigger active={activeTab === "payment"} onClick={() => setActiveTab("payment")}>
            💳 Payment
          </TabsTrigger>
          <TabsTrigger active={activeTab === "security"} onClick={() => setActiveTab("security")}>
            🔒 Security Configuration
          </TabsTrigger>
        </TabsList>

        <TabsContent active={activeTab === "general"}>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Site name</Label>
                  <Input placeholder="Phaton" />
                </div>
                <div>
                  <Label>Site URL</Label>
                  <Input placeholder="https://phaton.com" />
                </div>
                <div>
                  <Label>Site Description</Label>
                  <Input placeholder="Premium digital products marketplace" />
                </div>
                <div>
                  <Label>Support Email</Label>
                  <Input placeholder="support@phaton.com" />
                </div>
              </div>
              <div>
                <Label>Branding Logo</Label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 border rounded flex items-center justify-center cursor-pointer">
                    <Upload className="text-gray-500" />
                  </div>
                  <span className="text-sm text-gray-500">Upload logo</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent active={activeTab === "payment"}>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div>
                <Label>Default Currency</Label>
                <Input placeholder="USD" />
              </div>
              <div>
                <Label>Tax Rate %</Label>
                <Input placeholder="10%" />
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold">Payment Gateway</h3>
                <div className="flex items-center justify-between border p-3 rounded">
                  <div>
                    <p className="font-medium">Stripe</p>
                    <p className="text-sm text-gray-500">Credit cards, digital wallets</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between border p-3 rounded">
                  <div>
                    <p className="font-medium">PayPal</p>
                    <p className="text-sm text-gray-500">PayPal payments</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent active={activeTab === "security"}>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between border p-3 rounded">
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">Require 2FA for admin accounts</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between border p-3 rounded">
                <div>
                  <p className="font-medium">Email Verification</p>
                  <p className="text-sm text-gray-500">
                    Require email verification for new accounts
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
