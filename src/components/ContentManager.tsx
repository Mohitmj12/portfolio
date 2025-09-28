import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Plus, Trash2, Edit, Save, X, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';

export const ContentManager: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('projects');

  // This would typically connect to your content management system
  // For demo purposes, we'll show the interface

  const tabs = [
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        title="Content Manager"
      >
        <Settings className="h-6 w-6" />
      </motion.button>

      {/* Content Manager Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div>
                  <h2 className="text-2xl font-semibold">Content Manager</h2>
                  <p className="text-muted-foreground">Manage your portfolio content easily</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex">
                {/* Sidebar */}
                <div className="w-64 bg-muted/30 p-4">
                  <div className="space-y-2">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          activeTab === tab.id
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        }`}
                      >
                        <span className="mr-3">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 max-h-[calc(90vh-80px)] overflow-y-auto">
                  {activeTab === 'projects' && <ProjectsManager />}
                  {activeTab === 'skills' && <SkillsManager />}
                  {activeTab === 'personal' && <PersonalInfoManager />}
                  {activeTab === 'settings' && <SettingsManager />}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const ProjectsManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Manage Projects</h3>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      <div className="grid gap-4">
        {/* Example Project Card */}
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold">Fake News Detection</h4>
              <p className="text-sm text-muted-foreground mb-2">Machine Learning Project</p>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">Python</Badge>
                <Badge variant="outline">ML</Badge>
                <Badge variant="outline">NLP</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Video:</span>
                <EyeOff className="h-4 w-4" />
                <span>No video uploaded</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Add more project cards here */}
      </div>

      <Card className="p-4 border-dashed border-2 border-muted-foreground/30">
        <div className="text-center py-8">
          <Plus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h4 className="font-semibold mb-2">Add New Project</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Click to add a new project to your portfolio
          </p>
          <Button>Create Project</Button>
        </div>
      </Card>
    </div>
  );
};

const SkillsManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Manage Skills</h3>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Skill
        </Button>
      </div>

      <div className="space-y-4">
        <Card className="p-4">
          <h4 className="font-semibold mb-4">Programming Languages</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span>Python</span>
              <div className="flex items-center gap-2">
                <span className="text-sm">92%</span>
                <Button variant="outline" size="sm">
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
            </div>
            {/* Add more skills */}
          </div>
        </Card>
      </div>
    </div>
  );
};

const PersonalInfoManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Personal Information</h3>
      
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input defaultValue="Mohit Joshi" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tagline</label>
            <Input defaultValue="Data Analyst & Developer" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2">Location</label>
            <Input defaultValue="Dehradun, Uttarakhand, India" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input defaultValue="mohit.joshi@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">LinkedIn</label>
            <Input defaultValue="https://linkedin.com/in/mohitjoshi" />
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border">
          <Button className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
};

const SettingsManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Portfolio Settings</h3>
      
      <Card className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Dark Mode Default</h4>
              <p className="text-sm text-muted-foreground">Set default theme for visitors</p>
            </div>
            <Switch />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Show Video Previews</h4>
              <p className="text-sm text-muted-foreground">Enable video previews on project hover</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Smooth Animations</h4>
              <p className="text-sm text-muted-foreground">Enable smooth page transitions</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>
    </div>
  );
};