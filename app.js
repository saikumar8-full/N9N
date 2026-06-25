import React, { useState, useEffect, useRef, useMemo } from 'https://esm.sh/react@19';
import ReactDOM from 'https://esm.sh/react-dom@19/client';
import htm from 'https://esm.sh/htm';
import {
  Mail, MessageSquare, Calendar, CheckSquare, Sparkles, Zap, BarChart2, Settings, Home, Search, Bell, User, Plus, X, ChevronRight, Check, Send, Edit, RefreshCw, Trash2, ArrowUpRight, ArrowDownLeft, Clock, Info, CheckCircle2, AlertTriangle, AlertCircle, Play, Pause, PlusCircle, Filter, Eye, ChevronDown, MessageCircle, Briefcase, Moon, Sun, Monitor, LogOut, CheckSquare as CheckIcon, MoreVertical, Paperclip, Smile
} from 'https://esm.sh/lucide-react';

const html = htm.bind(React.createElement);

// --- INITIAL MOCK DATA ---
const INITIAL_EMAILS = [
  {
    id: 'em-1',
    sender: 'Elena Rostova (CEO)',
    email: 'elena@vanguard.io',
    subject: 'Urgent: Review Q3 Strategy & Growth Target Pitch Deck',
    preview: 'Hi Team, I need your input on the Q3 growth deck before we present it to the board on Friday. Particular attention should be paid to the European expansion strategy...',
    body: 'Hi Team,\n\nI need your input on the Q3 growth deck before we present it to the board on Friday. Particular attention should be paid to the European expansion strategy and our projected customer acquisition cost (CAC).\n\nPlease reply with your comments by tomorrow 5 PM so we can synthesize feedback.\n\nBest,\nElena Rostova\nCEO, Vanguard Tech',
    time: '09:14 AM',
    date: '2026-06-25',
    unread: true,
    priority: true,
    category: 'priority',
    source: 'Gmail',
    sourceColor: '#EA4335',
    replied: false,
    draft: null
  },
  {
    id: 'em-2',
    sender: 'Microsoft Teams',
    email: 'noreply@teams.microsoft.com',
    subject: 'Sarah Jenkins mentioned you in Marketing Planning channel',
    preview: 'Sarah Jenkins: @Executive We need approval on the budget allocation for the summer product campaign. The assets are ready in the shared drive...',
    body: 'Sarah Jenkins: @Executive We need approval on the budget allocation for the summer product campaign. The assets are ready in the shared drive. Let me know if you want any changes or if we can run it.',
    time: '08:42 AM',
    date: '2026-06-25',
    unread: true,
    priority: false,
    category: 'updates',
    source: 'Teams',
    sourceColor: '#6264A7',
    replied: false,
    draft: null
  },
  {
    id: 'em-3',
    sender: 'Slack (Finance Dev Team)',
    email: 'alerts@slack.com',
    subject: 'New message in #finance-reporting from David Chen',
    preview: 'David Chen: The monthly burn rate report is compiled. We saved 14% on hosting expenses by optimizing servers. Take a look at the sheet...',
    body: 'David Chen: The monthly burn rate report is compiled. We saved 14% on hosting expenses by optimizing servers. Take a look at the sheet. Let me know if you want to schedule a sync to review hosting budgets.',
    time: '07:55 AM',
    date: '2026-06-25',
    unread: false,
    priority: true,
    category: 'priority',
    source: 'Slack',
    sourceColor: '#4A154B',
    replied: false,
    draft: null
  },
  {
    id: 'em-4',
    sender: 'Arthur Vance',
    email: 'arthur@cloudventures.vc',
    subject: 'Seed Round Term Sheet Discussion schedule proposal',
    preview: 'Dear team, following up on our call yesterday, I have updated the valuation cap terms. Would you be open to a 30-minute sync this Friday?',
    body: 'Dear team,\n\nFollowing up on our call yesterday, I have updated the valuation cap terms in Section 4. Would you be open to a 30-minute sync this Friday morning around 10 AM EST to align?\n\nWarm regards,\nArthur Vance\nManaging Partner, CloudVentures',
    time: 'Yesterday',
    date: '2026-06-24',
    unread: false,
    priority: true,
    category: 'priority',
    source: 'Outlook',
    sourceColor: '#0078D4',
    replied: true,
    draft: 'Hi Arthur, thanks for the update. Yes, 10 AM EST on Friday works perfectly for us. Looking forward to speaking.'
  },
  {
    id: 'em-5',
    sender: 'WhatsApp Business',
    email: '+1 (555) 019-2834',
    subject: 'Customer Query: Upgrade subscription problems',
    preview: 'Customer: Hello, I am trying to upgrade our team license to Enterprise but the portal keeps giving a card processing error. Can you help?',
    body: 'Customer: Hello, I am trying to upgrade our team license to Enterprise but the portal keeps giving a card processing error. Can you help? We are a team of 45 people.',
    time: 'Yesterday',
    date: '2026-06-24',
    unread: false,
    priority: false,
    category: 'social',
    source: 'WhatsApp',
    sourceColor: '#25D366',
    replied: false,
    draft: null
  },
  {
    id: 'em-6',
    sender: 'LinkedIn Member Service',
    email: 'messaging-noreply@linkedin.com',
    subject: 'Mark Zuckerberg sent you a connection request',
    preview: 'Mark Zuckerberg wants to connect with you: "Hey, saw your presentation on AI agent automation at the tech conference last week. Impressive work..."',
    body: 'Mark Zuckerberg wants to connect with you:\n\n"Hey, saw your presentation on AI agent automation at the tech conference last week. Impressive work! Would love to sync up and discuss future collaborations."',
    time: '2 days ago',
    date: '2026-06-23',
    unread: false,
    priority: false,
    category: 'social',
    source: 'LinkedIn',
    sourceColor: '#0A66C2',
    replied: false,
    draft: null
  }
];

const INITIAL_TASKS = [
  { id: 't-1', title: 'Review Q3 strategy presentation deck', desc: 'Synthesize feedback from Elena Rostova and compile comments by Friday.', status: 'todo', priority: 'high', date: '2026-06-26', assignee: 'Me', source: 'Gmail' },
  { id: 't-2', title: 'Approve Summer Campaign Marketing budget', desc: 'Confirm final spending amounts with Sarah Jenkins on MS Teams.', status: 'todo', priority: 'medium', date: '2026-06-27', assignee: 'Me', source: 'Teams' },
  { id: 't-3', title: 'Optimize AWS infrastructure bills', desc: 'Investigate server cost savings suggested by David Chen on Slack.', status: 'in-progress', priority: 'low', date: '2026-06-30', assignee: 'David Chen', source: 'Slack' },
  { id: 't-4', title: 'Sign seed round venture sheet', desc: 'Execute valuation term sheet review with legal counsel.', status: 'done', priority: 'high', date: '2026-06-24', assignee: 'Me', source: 'Outlook' },
  { id: 't-5', title: 'Resolve card transaction bug on billing portal', desc: 'Delegate database query fix to engineering team.', status: 'backlog', priority: 'high', date: '2026-06-29', assignee: 'Engineering', source: 'WhatsApp' }
];

const INITIAL_EVENTS = [
  { id: 'ev-1', title: 'Board Pitch Preparation', date: '2026-06-25', start: '10:00 AM', end: '11:00 AM', type: 'indigo', calendar: 'Google Calendar' },
  { id: 'ev-2', title: 'Vanguard Q3 Tech Alignment Sync', date: '2026-06-25', start: '02:00 PM', end: '03:00 PM', type: 'blue', calendar: 'Outlook Calendar' },
  { id: 'ev-3', title: 'Arthur Vance - Seed Round Talk', date: '2026-06-26', start: '10:00 AM', end: '10:30 AM', type: 'emerald', calendar: 'Google Calendar' },
  { id: 'ev-4', title: 'Product Design Weekly', date: '2026-06-28', start: '01:00 PM', end: '02:00 PM', type: 'indigo', calendar: 'Apple Calendar' }
];

const INITIAL_AUTOMATIONS = [
  { id: 'au-1', name: 'CEO Urgent Escalation Rule', trigger: 'Email from Elena Rostova (CEO)', condition: 'Subject contains "Urgent"', action: 'Mark priority, create high-priority task, send push notification', active: true },
  { id: 'au-2', name: 'Seed Term Sheet Notification Tracker', trigger: 'Subject contains "Seed Round Term Sheet"', condition: 'Source is Outlook', action: 'Create calendar blocker and reminder', active: true },
  { id: 'au-3', name: 'WhatsApp Lead Auto-Assigner', trigger: 'Incoming message on WhatsApp Business', condition: 'Contains "Upgrade" or "Enterprise"', action: 'Create ticket in backlog, flag sales channel', active: false }
];

// --- APP COMPONENT ---
function App() {
  // Navigation & Authentication
  const [screen, setScreen] = useState('landing'); // 'landing', 'auth', 'workspace'
  const [authStep, setAuthStep] = useState(1); // 1 = Login select, 2 = 2FA verification
  const [authEmail, setAuthEmail] = useState('');
  const [auth2FACode, setAuth2FACode] = useState('');
  const [currentView, setCurrentView] = useState('home'); // 'home', 'inbox', 'emails', 'chats', 'calendar', 'tasks', 'assistant', 'automations', 'analytics', 'settings'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState('dark');

  // Application Data States (Client Database)
  const [emails, setEmails] = useState(INITIAL_EMAILS);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [automations, setAutomations] = useState(INITIAL_AUTOMATIONS);
  const [settings, setSettings] = useState({
    gmailConnected: true,
    outlookConnected: true,
    slackConnected: true,
    teamsConnected: true,
    whatsappConnected: true,
    telegramConnected: false,
    discordConnected: false,
    linkedinConnected: true,
    aiTone: 'Professional',
    aiMaxLength: 100,
    aiLanguage: 'English',
    autoEscalateCeo: true,
    notificationsEnabled: true
  });

  // UI Interactive States
  const [selectedEmailId, setSelectedEmailId] = useState('em-1');
  const [selectedTab, setSelectedTab] = useState('priority'); // 'priority', 'all', 'unread', 'updates', 'social'
  const [aiToneOption, setAiToneOption] = useState('Professional');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiDraft, setAiDraft] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [omnibarOpen, setOmnibarOpen] = useState(false);
  const [omnibarSelection, setOmnibarSelection] = useState(0);
  const [assistantText, setAssistantText] = useState('');
  const [assistantMessages, setAssistantMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello Executive. I am your workspace command center. You can tell me to schedule meetings, write drafts, extract action items, create tasks, or summarize your inbox.', time: '09:00 AM' }
  ]);
  const [toasts, setToasts] = useState([]);
  const [calendarViewMode, setCalendarViewMode] = useState('month'); // 'day', 'week', 'month', 'agenda'
  const [showNotificationPane, setShowNotificationPane] = useState(false);

  // AI Workspace Executive Briefing States
  const [briefingGenerating, setBriefingGenerating] = useState(false);
  const [briefingData, setBriefingData] = useState({
    summary: 'Briefing compiled. Connecting workspace pipelines...',
    actionItems: []
  });

  const handleRegenerateBriefing = () => {
    setBriefingGenerating(true);
    setTimeout(() => {
      // Analyze current emails state
      const unreadCount = emails.filter(e => e.unread).length;
      const priorityCount = emails.filter(e => e.priority).length;

      let summaryText = `Today's Executive Briefing is active. You have ${emails.length} active threads across connected profiles (${unreadCount} unread, ${priorityCount} prioritized by AI). `;
      
      if (emails.some(e => e.sender.includes('CEO') && e.unread)) {
        summaryText += `CRITICAL ACTION REQUIRED: You have an unread message from CEO Elena Rostova regarding Q3 Strategy & Pitch Deck details. `;
      }
      
      summaryText += `Key updates from channels: Slack updates show a 14% server budget saving by David Chen. Microsoft Teams records marketing budget approval requests from Sarah Jenkins. WhatsApp reports upgrade requests from customer +1(555)019-2834.`;

      // Dynamically extract actions
      const dynamicActions = [];
      emails.forEach((em, idx) => {
        if (em.unread || em.priority) {
          let actionText = '';
          let actionType = 'reply';
          if (em.sender.includes('CEO')) {
            actionText = `Submit feedback on Q3 strategic deck pitch slides to CEO Elena Rostova`;
            actionType = 'task';
          } else if (em.sender.includes('Teams')) {
            actionText = `Confirm Marketing Summer Campaign budget for Sarah Jenkins`;
            actionType = 'task';
          } else if (em.sender.includes('Slack')) {
            actionText = `Verify monthly burn rate server details sent by David Chen`;
            actionType = 'task';
          } else if (em.sender.includes('Arthur')) {
            actionText = `Schedule VC Seed Term Sheet negotiation session`;
            actionType = 'event';
          } else if (em.source === 'WhatsApp') {
            actionText = `Reply to subscription portal billing issues and upgrade support`;
            actionType = 'reply';
          } else {
            actionText = `Respond to ${em.sender} regarding "${em.subject}"`;
            actionType = 'reply';
          }
          
          dynamicActions.push({
            id: `act-dyn-${idx}`,
            text: actionText,
            source: em.source,
            type: actionType,
            refId: em.id
          });
        }
      });

      setBriefingData({
        summary: summaryText,
        actionItems: dynamicActions.slice(0, 5)
      });
      setBriefingGenerating(false);
      triggerToast('AI Briefing Refreshed', 'Inbox, chats, and calendar pipelines synthesized.', 'success');
    }, 1200);
  };

  // Compile briefing automatically on entry
  useEffect(() => {
    if (screen === 'workspace') {
      handleRegenerateBriefing();
    }
  }, [screen]);


  // New task builder modal / state
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [newTaskLane, setNewTaskLane] = useState('todo');

  // New automation builder states
  const [showAddAutomationModal, setShowAddAutomationModal] = useState(false);
  const [newAutoName, setNewAutoName] = useState('');
  const [newAutoTrigger, setNewAutoTrigger] = useState('Email from Elena Rostova (CEO)');
  const [newAutoCondition, setNewAutoCondition] = useState('Subject contains "Urgent"');
  const [newAutoAction, setNewAutoAction] = useState('Mark priority');

  // Active email calculated reference
  const selectedEmail = useMemo(() => {
    return emails.find(e => e.id === selectedEmailId) || emails[0];
  }, [emails, selectedEmailId]);

  // Handle Theme Updates
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOmnibarOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setOmnibarOpen(false);
        setShowNotificationPane(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Simulate real-time workspace sync notifications
  useEffect(() => {
    const messages = [
      { sender: 'David Chen', source: 'Slack', subject: 'Production Server Patch Complete', text: 'Servers upgraded, performance increased 18%.' },
      { sender: 'Sarah Jenkins', source: 'Teams', subject: 'Campaign Launch Assets Approved', text: 'Designer signed off on all layouts.' },
      { sender: 'Elena Rostova (CEO)', source: 'Gmail', subject: 'Board Meeting Prep Reminder', text: 'Please upload slides before 6 PM.' },
      { sender: 'Customer WhatsApp', source: 'WhatsApp', subject: 'Requesting Upgrade Consultation', text: 'Our executives want custom pricing plans.' }
    ];

    const timer = setInterval(() => {
      if (screen !== 'workspace') return;
      
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const newEmail = {
        id: `em-sim-${Date.now()}`,
        sender: randomMsg.sender,
        email: `${randomMsg.sender.toLowerCase().replace(/[^a-z]/g, '')}@company.com`,
        subject: randomMsg.subject,
        preview: randomMsg.text,
        body: `Hey Executive,\n\n${randomMsg.text}\n\nThanks,\n${randomMsg.sender}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0],
        unread: true,
        priority: randomMsg.sender.includes('CEO') ? true : false,
        category: randomMsg.sender.includes('CEO') ? 'priority' : 'updates',
        source: randomMsg.source,
        sourceColor: randomMsg.source === 'Slack' ? '#4A154B' : randomMsg.source === 'Teams' ? '#6264A7' : randomMsg.source === 'WhatsApp' ? '#25D366' : '#EA4335',
        replied: false,
        draft: null
      };

      // Add to inbox
      setEmails(prev => [newEmail, ...prev]);

      // Trigger automatic workflow rules check
      let matchesAutomation = false;
      let actionTaken = '';
      automations.forEach(auto => {
        if (!auto.active) return;
        const triggerMatch = auto.trigger.includes(newEmail.source) || auto.trigger.includes(newEmail.sender);
        const conditionMatch = auto.condition.includes("Urgent") ? newEmail.priority : true;

        if (triggerMatch && conditionMatch) {
          matchesAutomation = true;
          actionTaken = auto.action;

          // Run Action: Auto-create Task if action matches
          if (auto.action.toLowerCase().includes('task')) {
            const newTask = {
              id: `t-sim-${Date.now()}`,
              title: `[Auto Task] ${newEmail.subject}`,
              desc: `Generated from workflow rule trigger: ${auto.name}`,
              status: 'todo',
              priority: newEmail.priority ? 'high' : 'medium',
              date: newEmail.date,
              assignee: 'Me',
              source: newEmail.source
            };
            setTasks(prevTasks => [newTask, ...prevTasks]);
          }
        }
      });

      // Show toast alert
      triggerToast(
        `Sync Alert: ${randomMsg.source}`,
        `${randomMsg.sender}: ${randomMsg.subject}`,
        matchesAutomation ? 'success' : 'default',
        matchesAutomation ? `Automation Triggered: ${actionTaken}` : ''
      );

    }, 28000);

    return () => clearInterval(timer);
  }, [screen, automations]);

  const triggerToast = (title, desc, type = 'default', badge = '') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, desc, type, badge }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 6000);
  };

  // Login handler
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!authEmail) return;
    setAuthStep(2); // Jump to 2FA screen
  };

  const handle2FASubmit = (e) => {
    e.preventDefault();
    if (!auth2FACode) return;
    // Enter Workspace
    setScreen('workspace');
    triggerToast('Secure Connection Established', 'Workspace synchronized via SOC-2 E2E TLS Tunnel.', 'success');
  };

  // Generate AI Response Draft
  const generateAIDraft = (tone = aiToneOption) => {
    setAiGenerating(true);
    setAiToneOption(tone);
    setAiDraft('');
    
    // Typing effect simulation
    setTimeout(() => {
      let draftText = '';
      if (tone === 'Professional') {
        draftText = `Dear Elena,\n\nI have received the Q3 strategy presentation. I will perform a comprehensive review of the European expansion metrics and compiled board feedback, and upload our consolidated comments to the shared directory prior to the deadline tomorrow.\n\nSincerely,\nExecutive Workspace Assistant`;
      } else if (tone === 'Casual') {
        draftText = `Hi Elena,\n\nGot the Q3 deck! Looks solid. I'll scan the European expansion figures and drop my notes in the shared folder before tomorrow evening.\n\nCheers!`;
      } else if (tone === 'Concise') {
        draftText = `Elena: Received Q3 deck. Reviewing expansion metrics. Feedback submitted before tomorrow 5 PM.`;
      } else if (tone === 'Persuasive') {
        draftText = `Elena,\n\nThe Q3 growth strategy deck looks exceptionally well-structured. I will prioritize checking the European targets today. Let's showcase the hosting optimization savings as a solid proof of margins improvement. Will reply by tomorrow.`;
      } else {
        draftText = `Feedback on Q3 pitch deck received. Will submit comments prior to Friday Board meeting.`;
      }

      setAiDraft(draftText);
      setAiGenerating(false);
    }, 1500);
  };

  // AI assistant command handler
  const handleAssistantCommandSubmit = (e) => {
    if (e) e.preventDefault();
    if (!assistantText.trim()) return;

    const userMessage = { id: Date.now(), sender: 'user', text: assistantText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setAssistantMessages(prev => [...prev, userMessage]);
    const cmd = assistantText.toLowerCase();
    setAssistantText('');

    // AI thinking typing animation
    const replyId = Date.now() + 1;
    setAssistantMessages(prev => [...prev, { id: replyId, sender: 'ai', text: 'Typing...', time: 'Now', isTyping: true }]);

    setTimeout(() => {
      let responseText = '';
      
      if (cmd.includes('summarize') || cmd.includes('inbox')) {
        const unreadList = emails.filter(em => em.unread);
        responseText = `You have ${unreadList.length} unread communications. 1 urgent email from CEO Elena Rostova regarding "Review Q3 Strategy Pitch Deck" and 1 message notification from Microsoft Teams. Let me know if you want me to write replies.`;
      } else if (cmd.includes('create task') || cmd.includes('add task')) {
        const match = assistantText.match(/(?:create task|add task)\s*(.*)/i);
        const taskTitle = match ? match[1] : 'New AI Generated Task';
        const newTask = {
          id: `t-ast-${Date.now()}`,
          title: taskTitle,
          desc: 'Created via natural language commands in AI Assistant.',
          status: 'todo',
          priority: 'medium',
          date: new Date().toISOString().split('T')[0],
          assignee: 'Me',
          source: 'AI Engine'
        };
        setTasks(prev => [newTask, ...prev]);
        responseText = `Task created successfully: "${taskTitle}". Added to your To Do Kanban column.`;
      } else if (cmd.includes('schedule') || cmd.includes('meeting')) {
        const match = assistantText.match(/(?:schedule|meeting)\s*([a-zA-Z\s]*)\s*on\s*([a-zA-Z0-9-\/\s]*)/i);
        const meetingTitle = match ? match[1] : 'AI Synced Discussion';
        const dateStr = '2026-06-26';
        const newMeeting = {
          id: `ev-ast-${Date.now()}`,
          title: meetingTitle.trim(),
          date: dateStr,
          start: '11:00 AM',
          end: '11:30 AM',
          type: 'emerald',
          calendar: 'Google Calendar'
        };
        setEvents(prev => [...prev, newMeeting]);
        responseText = `Meeting scheduled: "${meetingTitle.trim()}" set on June 26th from 11:00 AM - 11:30 AM. Synced across Google Calendar.`;
      } else if (cmd.includes('urgent') || cmd.includes('ceo')) {
        setEmails(prev => prev.map(em => em.sender.includes('CEO') ? { ...em, priority: true } : em));
        responseText = `Found CEO emails. Escalated priority flag on Q3 Strategy Review.`;
      } else {
        responseText = `I searched connected accounts and found matching documents. Would you like me to draft an email reply or schedule a calendar follow-up?`;
      }

      setAssistantMessages(prev => prev.map(msg => msg.id === replyId ? { ...msg, text: responseText, isTyping: false } : msg));
    }, 1800);
  };

  // Add Task Modal Submit
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    const newTask = {
      id: `t-mod-${Date.now()}`,
      title: newTaskTitle,
      desc: newTaskDesc,
      status: newTaskLane,
      priority: newTaskPriority,
      date: new Date().toISOString().split('T')[0],
      assignee: 'Me',
      source: 'Custom'
    };
    setTasks(prev => [newTask, ...prev]);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setShowAddTaskModal(false);
    triggerToast('Task Created', `"${newTask.title}" added to tasks.`, 'success');
  };

  // Automation Rule Submit
  const handleCreateAutomation = (e) => {
    e.preventDefault();
    if (!newAutoName) return;
    const newAuto = {
      id: `au-mod-${Date.now()}`,
      name: newAutoName,
      trigger: newAutoTrigger,
      condition: newAutoCondition,
      action: newAutoAction,
      active: true
    };
    setAutomations(prev => [...prev, newAuto]);
    setNewAutoName('');
    setShowAddAutomationModal(false);
    triggerToast('Workflow Deployed', `Automation "${newAuto.name}" is now active.`, 'success');
  };

  // Omnibar Navigation
  const handleOmnibarClick = (action, view) => {
    setCurrentView(view);
    setOmnibarOpen(false);
    if (action) {
      triggerToast('Omnibar Action Executed', `Switched workspace focus.`, 'default');
    }
  };

  // Calculated Search items in Omnibar
  const filteredSearchItems = useMemo(() => {
    if (!searchQuery) return [];
    const lowerQuery = searchQuery.toLowerCase();
    const result = [];
    
    // Search in Emails
    emails.forEach(e => {
      if (e.subject.toLowerCase().includes(lowerQuery) || e.sender.toLowerCase().includes(lowerQuery)) {
        result.push({ title: e.subject, category: 'Emails', target: 'inbox', id: e.id });
      }
    });

    // Search in Tasks
    tasks.forEach(t => {
      if (t.title.toLowerCase().includes(lowerQuery) || t.desc.toLowerCase().includes(lowerQuery)) {
        result.push({ title: t.title, category: 'Tasks', target: 'tasks', id: t.id });
      }
    });

    // Search Settings
    if ('settings'.includes(lowerQuery)) {
      result.push({ title: 'Workspace Configuration Settings', category: 'Settings', target: 'settings' });
    }
    if ('automations'.includes(lowerQuery) || 'builder'.includes(lowerQuery)) {
      result.push({ title: 'No-Code Automation Builder', category: 'Automations', target: 'automations' });
    }

    return result.slice(0, 6);
  }, [emails, tasks, searchQuery]);

  return html`
    <div className="root-wrapper">
      
      <!-- REAL-TIME TOASTS ALERTS -->
      <div className="toast-container">
        ${toasts.map(toast => html`
          <div key=${toast.id} className="toast toast-${toast.type} animate-fade">
            <div className="flex-1">
              <div className="toast-title flex align-center gap-2">
                <span className="bullet-indicator" style=${{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--success)' }}></span>
                ${toast.title}
              </div>
              <div className="toast-desc">${toast.desc}</div>
              ${toast.badge && html`
                <div style=${{ fontSize: '0.72rem', marginTop: '0.35rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
                  ${toast.badge}
                </div>
              `}
            </div>
            <div className="toast-close" onClick=${() => setToasts(prev => prev.filter(t => t.id !== toast.id))}>
              <${X} size=${14} />
            </div>
          </div>
        `)}
      </div>

      <!-- OMNIBAR SEARCH COMMAND MODAL -->
      ${omnibarOpen && html`
        <div className="omnibar-overlay" onClick=${() => setOmnibarOpen(false)}>
          <div className="omnibar-modal" onClick=${e => e.stopPropagation()}>
            <div className="omnibar-search-box">
              <${Search} size=${18} className="text-muted" />
              <input 
                type="text" 
                className="omnibar-input" 
                placeholder="Type a command or search emails, tasks, meetings (Esc to close)..."
                value=${searchQuery}
                onChange=${e => setSearchQuery(e.target.value)}
                autoFocus
              />
              <span className="search-shortcut" style=${{ fontSize: '0.7rem' }}>ESC</span>
            </div>
            <div className="omnibar-results">
              ${filteredSearchItems.length === 0 ? html`
                <div className="p-4 text-center text-muted" style=${{ fontSize: '0.85rem' }}>
                  ${searchQuery ? 'No results found matching your query.' : 'Type to search across Connected Gmail, Slack, Calendar & Tasks...'}
                  <div style=${{ marginTop: '0.5rem', opacity: 0.6 }}>Try searching "Strategy", "AWS", "budget", or "settings"</div>
                </div>
              ` : filteredSearchItems.map((item, idx) => html`
                <div 
                  key=${idx} 
                  className="omnibar-item"
                  onClick=${() => {
                    if (item.target === 'inbox' && item.id) {
                      setSelectedEmailId(item.id);
                    }
                    handleOmnibarClick(true, item.target);
                  }}
                >
                  <${Briefcase} size=${16} className="text-muted" />
                  <span>${item.title}</span>
                  <span className="omnibar-item-meta">${item.category}</span>
                </div>
              `)}
            </div>
          </div>
        </div>
      `}

      <!-- RENDER SCREENS -->
      ${screen === 'landing' && html`
        <div className="landing-root animate-fade">
          <div className="landing-grid-bg"></div>
          <div className="landing-glow landing-glow-1"></div>
          <div className="landing-glow landing-glow-2"></div>

          <!-- Navigation Header -->
          <nav className="landing-nav">
            <div className="brand-logo">
              <${Sparkles} size=${20} />
              AI Executive Workspace
            </div>
            <div className="flex align-center gap-4" style=${{ zIndex: 10 }}>
              <button className="btn btn-ghost" onClick=${() => setScreen('auth')}>Log In</button>
              <button className="btn btn-primary" onClick=${() => setScreen('auth')}>Start Free Trial</button>
            </div>
          </nav>

          <!-- Hero Section -->
          <section className="landing-hero animate-fade">
            <div className="badge-new">
              <${Zap} size=${14} /> Unified Inbox & AI Assist Engine V2.0
            </div>
            <h1>One Workspace For Every<br />Conversation, Email, Task & Meeting.</h1>
            <p>Manage your entire professional life from a single AI-powered command center. Sync emails, chat applications, and tasks, then draft responses with automated instructions.</p>
            <div className="flex justify-center gap-4">
              <button className="btn btn-primary" onClick=${() => setScreen('auth')}>
                Start Free Trial <${ChevronRight} size=${16} />
              </button>
              <button className="btn btn-secondary" onClick=${() => {
                setScreen('workspace');
                triggerToast('Demo Preview Session', 'Logged in as mock Executive.', 'default');
              }}>
                Interactive Demo Preview
              </button>
            </div>
          </section>

          <!-- Live Mockup Container -->
          <div className="mockup-container">
            <div className="mockup-window">
              <div className="mockup-header">
                <div className="mockup-dot dot-red"></div>
                <div className="mockup-dot dot-yellow"></div>
                <div className="mockup-dot dot-green"></div>
                <div style=${{ margin: '0 auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>app.executiveworkspace.ai/dashboard</div>
              </div>
              <div className="mockup-body">
                <!-- Sidebar -->
                <div className="mockup-sidebar">
                  <div className="brand-logo" style=${{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    <${Sparkles} size=${14} /> Command Center
                  </div>
                  <div className="mockup-menu-item" style=${{ background: 'var(--accent-primary-rgba)', opacity: 1 }}></div>
                  <div className="mockup-menu-item"></div>
                  <div className="mockup-menu-item"></div>
                  <div className="mockup-menu-item"></div>
                  <div className="mockup-menu-item"></div>
                </div>
                <!-- Content panel preview -->
                <div className="mockup-content">
                  <div className="mockup-panel flex flex-col justify-between">
                    <div>
                      <div style=${{ fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Priority Unified Inbox</div>
                      <div style=${{ height: 1, background: 'var(--border-color)', marginBottom: '0.5rem' }}></div>
                      <div style=${{ fontSize: '0.7rem', opacity: 0.8, marginBottom: '0.4rem' }}>CEO Elena Rostova — Urgent Q3 targets feedback</div>
                      <div style=${{ fontSize: '0.7rem', opacity: 0.5 }}>Slack Alert — Hosting cost saves update</div>
                    </div>
                    <div style=${{ background: 'var(--accent-secondary-rgba)', padding: '0.5rem', borderRadius: 6, fontSize: '0.7rem' }}>
                      <span style=${{ color: 'var(--accent-secondary)', fontWeight: 'bold' }}>AI Suggestion:</span> Professional reply draft ready.
                    </div>
                  </div>
                  <div className="mockup-panel flex flex-col justify-between" style=${{ background: 'var(--bg-tertiary)' }}>
                    <div style=${{ fontSize: '0.75rem', fontWeight: 'bold' }}>Analytics Metric</div>
                    <div style=${{ height: 60, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                      <div style=${{ flex: 1, background: 'var(--accent-primary)', height: '40%' }}></div>
                      <div style=${{ flex: 1, background: 'var(--accent-secondary)', height: '75%' }}></div>
                      <div style=${{ flex: 1, background: 'var(--accent-cyan)', height: '90%' }}></div>
                    </div>
                    <div style=${{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Response Time: -18 mins</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Feature Columns -->
          <section className="landing-features grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper"><${Mail} size=${20} /></div>
              <h3>Unified Workspace Inbox</h3>
              <p>Consolidate Outlook, Gmail, Slack messages, WhatsApp, and Discord into a single queue. Never lose context toggling communication tools.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><${Sparkles} size=${20} /></div>
              <h3>AI Response Copilot</h3>
              <p>Generate precise drafts instantly in multiple tones (Professional, Casual, Concise). Edit and approve replies with a single button click.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-wrapper"><${Zap} size=${20} /></div>
              <h3>Automation Engine</h3>
              <p>Create visual flowcharts connecting triggers to actions. Let the system categorize CEO emails and generate task trackers in the background.</p>
            </div>
          </section>

          <!-- Pricing Section -->
          <section className="landing-pricing">
            <div className="pricing-title">
              <h2>Simple Enterprise-Grade Pricing</h2>
              <p style=${{ color: 'var(--text-secondary)' }}>Get full access to features without hidden setup limits.</p>
            </div>
            <div className="pricing-grid">
              <div className="pricing-card">
                <h3>Executive Pro</h3>
                <div className="pricing-price">$29<span style=${{ fontSize: '1rem', fontWeight: 'normal' }}> / month</span></div>
                <p style=${{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Perfect for busy executives running scaling organizations.</p>
                <ul className="pricing-features-list">
                  <li><${Check} size=${14} /> 5 Email Account Connections</li>
                  <li><${Check} size=${14} /> Slack, Teams, WhatsApp Integration</li>
                  <li><${Check} size=${14} /> 10,000 AI draft generations/mo</li>
                  <li><${Check} size=${14} /> Core Kanban & Calendar sync</li>
                </ul>
                <button className="btn btn-secondary" style=${{ width: '100%' }} onClick=${() => setScreen('auth')}>Start Free Trial</button>
              </div>
              <div className="pricing-card popular">
                <span className="pricing-tag">RECOMMENDED</span>
                <h3>Corporate Command</h3>
                <div className="pricing-price">$79<span style=${{ fontSize: '1rem', fontWeight: 'normal' }}> / month</span></div>
                <p style=${{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Complete security compliance, E2E logs, and custom rules.</p>
                <ul className="pricing-features-list">
                  <li><${Check} size=${14} /> Unlimited Account Connections</li>
                  <li><${Check} size=${14} /> WhatsApp Business API integration</li>
                  <li><${Check} size=${14} /> Unlimited AI response engine</li>
                  <li><${Check} size=${14} /> No-Code Automation Workflow Builder</li>
                  <li><${Check} size=${14} /> SOC-2 Compliance Audit Logs</li>
                </ul>
                <button className="btn btn-primary" style=${{ width: '100%' }} onClick=${() => setScreen('auth')}>Go Premium</button>
              </div>
            </div>
          </section>

          <!-- FAQ Accordion -->
          <section className="landing-faq">
            <h2 style=${{ textAlign: 'center', marginBottom: '2rem' }}>Frequently Asked Questions</h2>
            
            <div className="faq-item" onClick=${() => {
              const el = document.getElementById('faq-ans-1');
              el.classList.toggle('show');
            }}>
              <div className="faq-question">
                Is my data secure?
                <${ChevronDown} size=${18} />
              </div>
              <div id="faq-ans-1" className="faq-answer">
                Yes, absolutely. We enforce End-to-End Encryption where possible. Database writes are secured inside an enterprise-grade sandbox, complying with GDPR and SOC-2 specifications. We do not store raw emails on centralized relays.
              </div>
            </div>

            <div className="faq-item" onClick=${() => {
              const el = document.getElementById('faq-ans-2');
              el.classList.toggle('show');
            }}>
              <div className="faq-question">
                Which messaging platforms are supported?
                <${ChevronDown} size=${18} />
              </div>
              <div id="faq-ans-2" className="faq-answer">
                We support Gmail, Microsoft Outlook, Apple iCloud, Slack Workspace API, Microsoft Teams Developer Portal, WhatsApp Business, Telegram Business, and LinkedIn Messaging.
              </div>
            </div>
          </section>

          <footer className="landing-footer">
            <p>© 2026 AI Executive Workspace Inc. Built for peak professional workflow efficiency.</p>
          </footer>
        </div>
      `}

      ${screen === 'auth' && html`
        <div className="auth-root">
          <div className="auth-card">
            <div className="brand-logo justify-center" style=${{ marginBottom: '1rem' }}>
              <${Sparkles} size=${22} />
              AI Executive Workspace
            </div>
            
            ${authStep === 1 ? html`
              <div>
                <h2 className="auth-title">Welcome Back</h2>
                <p className="auth-subtitle">Log in to open your executive dashboard command center</p>
                
                <div className="auth-social-buttons">
                  <button className="btn-social" onClick=${() => { setAuthEmail('executive@vanguard.io'); setAuthStep(2); }}>
                    Google
                  </button>
                  <button className="btn-social" onClick=${() => { setAuthEmail('executive@vanguard.io'); setAuthStep(2); }}>
                    Microsoft
                  </button>
                </div>
                
                <div className="auth-divider">Or continue with</div>
                
                <form onSubmit=${handleLoginSubmit}>
                  <div className="form-group">
                    <label className="form-label">Work Email</label>
                    <input 
                      type="email" 
                      className="form-input" 
                      placeholder="e.g. executive@vanguard.io" 
                      required 
                      value=${authEmail} 
                      onChange=${e => setAuthEmail(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style=${{ width: '100%', marginTop: '0.5rem' }}>
                    Continue with Email
                  </button>
                </form>
              </div>
            ` : html`
              <div>
                <h2 className="auth-title">Two-Factor Auth</h2>
                <p className="auth-subtitle">We sent a secure verification code to <strong>${authEmail}</strong></p>
                
                <form onSubmit=${handle2FASubmit}>
                  <div className="form-group">
                    <label className="form-label">6-Digit Access PIN</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="123456" 
                      maxLength="6"
                      required 
                      value=${auth2FACode} 
                      onChange=${e => setAuth2FACode(e.target.value)}
                      style=${{ textAlign: 'center', letterSpacing: '0.4em', fontSize: '1.2rem', fontFamily: 'var(--font-secondary)' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style=${{ width: '100%', marginTop: '0.5rem' }}>
                    Verify & Sync Workspace
                  </button>
                </form>
                <div style=${{ marginTop: '1.5rem', textAlign: 'center' }}>
                  <button className="btn btn-ghost" style=${{ fontSize: '0.8rem' }} onClick=${() => setAuthStep(1)}>
                    Back to Login Options
                  </button>
                </div>
              </div>
            `}
          </div>
        </div>
      `}

      ${screen === 'workspace' && html`
        <div className="app-container animate-fade">
          
          <!-- LEFT SIDEBAR PANEL -->
          <aside className="sidebar ${sidebarCollapsed ? 'collapsed' : ''}">
            <div className="sidebar-header">
              ${!sidebarCollapsed && html`
                <div className="brand-logo">
                  <${Sparkles} size=${16} />
                  Exec Workspace
                </div>
              `}
              <button 
                className="icon-btn" 
                style=${{ border: 'none', background: 'transparent', marginLeft: 'auto' }}
                onClick=${() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                ${sidebarCollapsed ? html`<${ChevronRight} size=${16} />` : html`<${X} size=${16} />`}
              </button>
            </div>

            <nav className="sidebar-nav">
              <ul className="sidebar-menu-list">
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'home' ? 'active' : ''}" onClick=${() => setCurrentView('home')}>
                    <${Home} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'Home Dashboard'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'briefing' ? 'active' : ''}" onClick=${() => setCurrentView('briefing')}>
                    <${Sparkles} className="sidebar-link-icon" style=${{ color: 'var(--accent-secondary)' }} />
                    ${!sidebarCollapsed && 'AI Daily Briefing'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'inbox' ? 'active' : ''}" onClick=${() => setCurrentView('inbox')}>
                    <${Mail} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'Unified Inbox'}
                    ${!sidebarCollapsed && emails.filter(e => e.unread).length > 0 && html`
                      <span style=${{ marginLeft: 'auto', background: 'var(--error)', color: 'white', fontSize: '0.75rem', padding: '0.05rem 0.35rem', borderRadius: 4, fontWeight: 'bold' }}>
                        ${emails.filter(e => e.unread).length}
                      </span>
                    `}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'emails' ? 'active' : ''}" onClick=${() => setCurrentView('emails')}>
                    <${Mail} className="sidebar-link-icon" style=${{ color: 'var(--accent-primary)' }} />
                    ${!sidebarCollapsed && 'Sync Emails'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'chats' ? 'active' : ''}" onClick=${() => setCurrentView('chats')}>
                    <${MessageSquare} className="sidebar-link-icon" style=${{ color: 'var(--success)' }} />
                    ${!sidebarCollapsed && 'Sync Chat Apps'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'calendar' ? 'active' : ''}" onClick=${() => setCurrentView('calendar')}>
                    <${Calendar} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'Calendar & Meetings'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'tasks' ? 'active' : ''}" onClick=${() => setCurrentView('tasks')}>
                    <${CheckSquare} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'Task Planner'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'assistant' ? 'active' : ''}" onClick=${() => setCurrentView('assistant')}>
                    <${Sparkles} className="sidebar-link-icon" style=${{ color: 'var(--accent-cyan)' }} />
                    ${!sidebarCollapsed && 'AI Chat Assistant'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'automations' ? 'active' : ''}" onClick=${() => setCurrentView('automations')}>
                    <${Zap} className="sidebar-link-icon" style=${{ color: 'var(--warning)' }} />
                    ${!sidebarCollapsed && 'Automation Engine'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'analytics' ? 'active' : ''}" onClick=${() => setCurrentView('analytics')}>
                    <${BarChart2} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'Analytics Report'}
                  </a>
                </li>
                <li className="sidebar-menu-item">
                  <a className="sidebar-link ${currentView === 'settings' ? 'active' : ''}" onClick=${() => setCurrentView('settings')}>
                    <${Settings} className="sidebar-link-icon" />
                    ${!sidebarCollapsed && 'System Settings'}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="sidebar-footer">
              <div className="user-avatar">EX</div>
              ${!sidebarCollapsed && html`
                <div className="user-details flex-1">
                  <span className="user-name">Executive User</span>
                  <span className="user-email">exec@vanguard.io</span>
                </div>
                <button className="icon-btn" style=${{ border: 'none', background: 'transparent' }} onClick=${() => setScreen('landing')}>
                  <${LogOut} size=${14} />
                </button>
              `}
            </div>
          </aside>

          <!-- MAIN LAYOUT CONTENT -->
          <main className="main-wrapper">
            
            <!-- Top Navigation Bar -->
            <header className="top-nav">
              <div className="search-trigger" onClick=${() => setOmnibarOpen(true)}>
                <${Search} size=${14} />
                <span>Search everything...</span>
                <span className="search-shortcut">⌘K</span>
              </div>

              <div className="top-actions">
                <!-- Theme Toggle Button -->
                <button className="icon-btn" onClick=${() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle Light/Dark Theme">
                  ${theme === 'dark' ? html`<${Sun} size=${16} />` : html`<${Moon} size=${16} />`}
                </button>

                <!-- Notifications Panel Bell -->
                <button className="icon-btn" onClick=${() => setShowNotificationPane(prev => !prev)}>
                  <${Bell} size=${16} />
                  ${emails.filter(e => e.unread).length > 0 && html`<span className="badge-dot"></span>`}
                </button>

                <div className="flex align-center gap-2" style=${{ fontSize: '0.85rem' }}>
                  <span className="bullet-indicator" style=${{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--success)' }}></span>
                  <span style=${{ opacity: 0.8 }}>Live Sync</span>
                </div>
              </div>

              <!-- Notifications Overlay dropdown -->
              ${showNotificationPane && html`
                <div className="omnibar-overlay" style=${{ paddingTop: '64px', justifyContent: 'flex-end', paddingRight: '2rem' }} onClick=${() => setShowNotificationPane(false)}>
                  <div className="omnibar-modal" style=${{ width: '320px', height: 'fit-content', maxHeight: '400px' }} onClick=${e => e.stopPropagation()}>
                    <div className="p-3 border-bottom flex justify-between align-center" style=${{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-tertiary)' }}>
                      <span style=${{ fontWeight: 'bold', fontSize: '0.85rem' }}>Real-time Notifications</span>
                      <button className="btn btn-ghost" style=${{ padding: '0.2rem', borderRadius: 4 }} onClick=${() => setEmails(prev => prev.map(em => ({ ...em, unread: false })))}>Mark all read</button>
                    </div>
                    <div style=${{ overflowY: 'auto', maxHeight: '320px' }}>
                      ${emails.filter(e => e.unread).length === 0 ? html`
                        <div className="p-4 text-center text-muted" style=${{ fontSize: '0.8rem' }}>No new system notifications.</div>
                      ` : emails.filter(e => e.unread).map(e => html`
                        <div key=${e.id} className="p-3 border-bottom" style=${{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }} onClick=${() => { setCurrentView('inbox'); setSelectedEmailId(e.id); setShowNotificationPane(false); }}>
                          <div style=${{ fontSize: '0.78rem', fontWeight: 'bold' }}>New communication from ${e.sender}</div>
                          <div style=${{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>${e.subject}</div>
                          <div style=${{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>${e.time} via ${e.source}</div>
                        </div>
                      `)}
                    </div>
                  </div>
                </div>
              `}
            </header>

            <!-- PAGE ROUTER PANELS -->
            <div className="page-container">
              
              <!-- PAGE 1: HOME DASHBOARD -->
              ${currentView === 'home' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '2rem' }}>
                    <div>
                      <h1 style=${{ fontSize: '1.75rem' }}>Welcome Back, Executive</h1>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Unified command center is online. Data synced with 6 local service pipelines.</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn btn-secondary" onClick=${() => {
                        setEmails(INITIAL_EMAILS);
                        setTasks(INITIAL_TASKS);
                        setEvents(INITIAL_EVENTS);
                        triggerToast('Data Reset', 'Workspace databases restored to initial presets.', 'warning');
                      }}>
                        Reset Demo Data
                      </button>
                      <button className="btn btn-primary" onClick=${() => setCurrentView('inbox')}>
                        Go to Inbox
                      </button>
                    </div>
                  </div>

                  <!-- METRICS GRID -->
                  <div className="dashboard-grid">
                    <div className="dashboard-card">
                      <div className="card-title-header">
                        <h3>Response Time</h3>
                        <${Clock} size=${18} style=${{ color: 'var(--accent-primary)' }} />
                      </div>
                      <div className="card-metric-value">4.2 min</div>
                      <div className="card-metric-subtext text-success">
                        <${ArrowDownLeft} size=${14} /> -18% response lag this week
                      </div>
                    </div>
                    
                    <div className="dashboard-card">
                      <div className="card-title-header">
                        <h3>Inbox Balance</h3>
                        <${Mail} size=${18} style=${{ color: 'var(--success)' }} />
                      </div>
                      <div className="card-metric-value">${emails.filter(e => e.unread).length} / ${emails.length}</div>
                      <div className="card-metric-subtext">
                        Unread threads across Gmail, Teams & Slack
                      </div>
                    </div>

                    <div className="dashboard-card">
                      <div className="card-title-header">
                        <h3>Task Completion</h3>
                        <${CheckSquare} size=${18} style=${{ color: 'var(--warning)' }} />
                      </div>
                      <div className="card-metric-value">${tasks.filter(t => t.status === 'done').length} / ${tasks.length}</div>
                      <div className="card-metric-subtext text-success">
                        ${Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100)}% completion score
                      </div>
                    </div>
                  </div>

                  <!-- PANELS AREA -->
                  <div className="grid" style=${{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                    
                    <!-- Inbox Priorities Overview -->
                    <div className="dashboard-card">
                      <h3 style=${{ fontSize: '1.1rem', marginBottom: '1rem' }}>Priority Inbox Threads</h3>
                      <div style=${{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        ${emails.slice(0, 3).map(e => html`
                          <div 
                            key=${e.id} 
                            style=${{ display: 'flex', justifyContent: 'space-between', padding: '0.85rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', cursor: 'pointer' }}
                            onClick=${() => { setSelectedEmailId(e.id); setCurrentView('inbox'); }}
                          >
                            <div className="flex flex-col gap-1">
                              <span style=${{ fontWeight: 'bold', fontSize: '0.85rem' }}>${e.sender}</span>
                              <span style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>${e.subject}</span>
                            </div>
                            <div style=${{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                              <span className="badge-source" style=${{ backgroundColor: e.sourceColor, color: 'white' }}>${e.source}</span>
                              <span style=${{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>${e.time}</span>
                            </div>
                          </div>
                        `)}
                      </div>
                    </div>

                    <!-- Quick Tools Pane -->
                    <div className="dashboard-card">
                      <h3 style=${{ fontSize: '1.1rem', marginBottom: '1rem' }}>Quick Executive Tools</h3>
                      <div className="quick-tools-grid">
                        <div className="quick-tool-btn" onClick=${() => { setShowAddTaskModal(true); setNewTaskLane('todo'); }}>
                          <${PlusCircle} size=${20} />
                          <span style=${{ fontSize: '0.8rem', fontWeight: 'bold' }}>Create Task</span>
                        </div>
                        <div className="quick-tool-btn" onClick=${() => { setCurrentView('briefing'); }}>
                          <${Sparkles} size=${20} style=${{ color: 'var(--accent-secondary)' }} />
                          <span style=${{ fontSize: '0.8rem', fontWeight: 'bold' }}>Daily Briefing</span>
                        </div>
                        <div className="quick-tool-btn" onClick=${() => { setShowAddAutomationModal(true); }}>
                          <${Zap} size=${20} />
                          <span style=${{ fontSize: '0.8rem', fontWeight: 'bold' }}>Add Automation</span>
                        </div>
                        <div className="quick-tool-btn" onClick=${() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                          <${Sun} size=${20} />
                          <span style=${{ fontSize: '0.8rem', fontWeight: 'bold' }}>Toggle Theme</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              `}

              <!-- PAGE 2: UNIFIED INBOX -->
              ${currentView === 'inbox' && html`
                <div className="animate-fade" style=${{ height: '100%' }}>
                  <div className="split-pane-layout">
                    
                    <!-- Left List Pane -->
                    <div className="split-list-panel">
                      <div className="split-list-header flex flex-col gap-2">
                        <div className="flex justify-between align-center">
                          <h2 style=${{ fontSize: '1.1rem' }}>Unified Queue</h2>
                          <button className="icon-btn" onClick=${() => triggerToast('Mail Sync Check', 'Gmail and Outlook connections refreshed.', 'success')}>
                            <${RefreshCw} size={14} />
                          </button>
                        </div>
                        <div className="flex" style=${{ background: 'var(--bg-tertiary)', borderRadius: 6, padding: '0.2rem' }}>
                          <button className="btn btn-ghost flex-1 ${selectedTab === 'priority' ? 'active' : ''}" style=${{ padding: '0.35rem', fontSize: '0.75rem', borderRadius: 4, background: selectedTab === 'priority' ? 'var(--bg-secondary)' : 'transparent', fontWeight: selectedTab === 'priority' ? 'bold' : 'normal' }} onClick=${() => setSelectedTab('priority')}>Priority</button>
                          <button className="btn btn-ghost flex-1 ${selectedTab === 'all' ? 'active' : ''}" style=${{ padding: '0.35rem', fontSize: '0.75rem', borderRadius: 4, background: selectedTab === 'all' ? 'var(--bg-secondary)' : 'transparent', fontWeight: selectedTab === 'all' ? 'bold' : 'normal' }} onClick=${() => setSelectedTab('all')}>All</button>
                          <button className="btn btn-ghost flex-1 ${selectedTab === 'unread' ? 'active' : ''}" style=${{ padding: '0.35rem', fontSize: '0.75rem', borderRadius: 4, background: selectedTab === 'unread' ? 'var(--bg-secondary)' : 'transparent', fontWeight: selectedTab === 'unread' ? 'bold' : 'normal' }} onClick=${() => setSelectedTab('unread')}>Unread</button>
                        </div>
                      </div>
                      
                      <div className="list-scroll-area">
                        ${emails
                          .filter(e => {
                            if (selectedTab === 'priority') return e.priority;
                            if (selectedTab === 'unread') return e.unread;
                            return true;
                          })
                          .map(e => html`
                            <div 
                              key=${e.id} 
                              className="inbox-list-item ${selectedEmailId === e.id ? 'selected' : ''}"
                              onClick=${() => {
                                setSelectedEmailId(e.id);
                                setEmails(prev => prev.map(em => em.id === e.id ? { ...em, unread: false } : em));
                              }}
                            >
                              <div className="inbox-item-header">
                                <span className="inbox-sender">
                                  ${e.sender}
                                </span>
                                <span className="inbox-time">${e.time}</span>
                              </div>
                              <div className="inbox-subject">${e.subject}</div>
                              <div className="inbox-preview">${e.preview}</div>
                              <div className="inbox-badges">
                                <span className="badge-source" style=${{ backgroundColor: e.sourceColor, color: 'white' }}>${e.source}</span>
                                ${e.priority && html`<span className="badge-priority">AI Priority</span>`}
                              </div>
                            </div>
                          `)}
                      </div>
                    </div>

                    <!-- Right Detail Pane -->
                    <div className="split-content-panel">
                      ${selectedEmail ? html`
                        <div className="flex-1 flex flex-col overflow-hidden">
                          <!-- Detail Header -->
                          <div className="detail-header">
                            <div>
                              <h2 className="detail-subject">${selectedEmail.subject}</h2>
                              <div className="detail-sender-row">
                                <div className="user-avatar" style=${{ width: 32, height: 32 }}>${selectedEmail.sender[0]}</div>
                                <div>
                                  <div style=${{ fontSize: '0.85rem', fontWeight: 'bold' }}>${selectedEmail.sender}</div>
                                  <div style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>${selectedEmail.email} • Sent via ${selectedEmail.source}</div>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button className="icon-btn" onClick=${() => {
                                setEmails(prev => prev.map(em => em.id === selectedEmail.id ? { ...em, priority: !em.priority } : em));
                                triggerToast('Priority Toggled', 'Thread rating updated.', 'default');
                              }} title="Toggle AI Priority">
                                <${Sparkles} size=${16} style=${{ color: selectedEmail.priority ? 'var(--warning)' : 'inherit' }} />
                              </button>
                              <button className="icon-btn" onClick=${() => {
                                setEmails(prev => prev.filter(em => em.id !== selectedEmail.id));
                                triggerToast('Conversation Deleted', 'Item moved to Archive.', 'error');
                              }} title="Delete Thread">
                                <${Trash2} size=${16} />
                              </button>
                            </div>
                          </div>

                          <!-- Detail Body / Messages -->
                          <div className="detail-body">
                            <div className="message-bubble">
                              <div className="message-bubble-header">
                                <span>${selectedEmail.sender}</span>
                                <span>${selectedEmail.time}</span>
                              </div>
                              <div className="message-bubble-text" style=${{ whiteSpace: 'pre-wrap' }}>
                                ${selectedEmail.body}
                              </div>
                            </div>

                            ${selectedEmail.replied && html`
                              <div className="message-bubble" style=${{ marginLeft: 'auto', background: 'var(--accent-primary-rgba)', borderLeft: '3px solid var(--accent-primary)' }}>
                                <div className="message-bubble-header">
                                  <span style=${{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>Sent Reply Draft</span>
                                  <span>Just now</span>
                                </div>
                                <div className="message-bubble-text" style=${{ whiteSpace: 'pre-wrap' }}>
                                  ${selectedEmail.draft}
                                </div>
                              </div>
                            `}

                            <!-- AI Response Engine Panel -->
                            ${!selectedEmail.replied && html`
                              <div className="ai-response-box">
                                <div className="flex justify-between align-center" style=${{ marginBottom: '0.75rem' }}>
                                  <div className="flex align-center gap-1" style=${{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>
                                    <${Sparkles} size=${14} />
                                    AI Reply Suggestion Engine
                                  </div>
                                  <span style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rules: Professional tone</span>
                                </div>

                                <div className="ai-engine-controls">
                                  <button className="btn-ai-prompt ${aiToneOption === 'Professional' ? 'active' : ''}" onClick=${() => generateAIDraft('Professional')}>Reply Professionally</button>
                                  <button className="btn-ai-prompt ${aiToneOption === 'Casual' ? 'active' : ''}" onClick=${() => generateAIDraft('Casual')}>Reply Casually</button>
                                  <button className="btn-ai-prompt ${aiToneOption === 'Concise' ? 'active' : ''}" onClick=${() => generateAIDraft('Concise')}>Make Concise</button>
                                  <button className="btn-ai-prompt ${aiToneOption === 'Persuasive' ? 'active' : ''}" onClick=${() => generateAIDraft('Persuasive')}>Be Persuasive</button>
                                </div>

                                ${aiGenerating ? html`
                                  <div style=${{ padding: '1.5rem', textClassName: 'text-muted', fontSize: '0.85rem' }}>
                                    <span className="typing-dot"></span>
                                    <span className="typing-dot"></span>
                                    <span className="typing-dot"></span>
                                    <span style=${{ marginLeft: '0.5rem' }}>Generating reply draft based on custom instructions...</span>
                                  </div>
                                ` : html`
                                  <div>
                                    <textarea 
                                      className="ai-draft-content" 
                                      value=${aiDraft || 'Select an action above to draft response.'} 
                                      onChange=${e => setAiDraft(e.target.value)}
                                    ></textarea>
                                    <div className="ai-action-row">
                                      <button className="btn btn-secondary" onClick=${() => setAiDraft('')}>Discard</button>
                                      <button 
                                        className="btn btn-primary" 
                                        onClick=${() => {
                                          if (!aiDraft) return;
                                          setEmails(prev => prev.map(em => em.id === selectedEmail.id ? { ...em, replied: true, draft: aiDraft } : em));
                                          triggerToast('Draft Dispatched', 'Reply sent successfully via source pipeline.', 'success');
                                        }}
                                      >
                                        <${Send} size=${14} /> Send Reply
                                      </button>
                                    </div>
                                  </div>
                                `}
                              </div>
                            `}
                          </div>
                        </div>
                      ` : html`
                        <div className="flex-col justify-center align-center flex-1 text-muted">
                          <${Mail} size=${40} style=${{ opacity: 0.3, marginBottom: '1rem' }} />
                          No conversation selected.
                        </div>
                      `}
                    </div>
                  </div>
                </div>
              `}

              <!-- PAGE 3: SYNC EMAILS (Filtered Gmail/Outlook) -->
              ${currentView === 'emails' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '1.5rem' }}>
                    <div>
                      <h2>Synced Email Pipelines</h2>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Consolidated view for Gmail and Microsoft Outlook connections.</p>
                    </div>
                  </div>
                  <div className="task-list-view">
                    ${emails.filter(e => e.source === 'Gmail' || e.source === 'Outlook').map(e => html`
                      <div key=${e.id} className="task-list-row justify-between">
                        <div className="flex align-center gap-3">
                          <span className="badge-source" style=${{ backgroundColor: e.sourceColor, color: 'white' }}>${e.source}</span>
                          <div>
                            <div style=${{ fontWeight: 'bold' }}>${e.sender}</div>
                            <div style=${{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>${e.subject}</div>
                          </div>
                        </div>
                        <div className="flex align-center gap-3">
                          <span style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>${e.date}</span>
                          <button className="btn btn-ghost" style=${{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }} onClick=${() => { setSelectedEmailId(e.id); setCurrentView('inbox'); }}>View</button>
                        </div>
                      </div>
                    `)}
                  </div>
                </div>
              `}

              <!-- PAGE 4: CHATS VIEWS (Slack/Teams/Whatsapp) -->
              ${currentView === 'chats' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '1.5rem' }}>
                    <div>
                      <h2>Connected Chat Applications</h2>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Consolidated notifications from Slack, MS Teams, WhatsApp Business, and LinkedIn.</p>
                    </div>
                  </div>
                  <div className="task-list-view">
                    ${emails.filter(e => e.source !== 'Gmail' && e.source !== 'Outlook').map(e => html`
                      <div key=${e.id} className="task-list-row justify-between">
                        <div className="flex align-center gap-3">
                          <span className="badge-source" style=${{ backgroundColor: e.sourceColor, color: 'white' }}>${e.source}</span>
                          <div>
                            <div style=${{ fontWeight: 'bold' }}>${e.sender}</div>
                            <div style=${{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>${e.subject}</div>
                          </div>
                        </div>
                        <div className="flex align-center gap-3">
                          <span style=${{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>${e.time}</span>
                          <button className="btn btn-ghost" style=${{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }} onClick=${() => { setSelectedEmailId(e.id); setCurrentView('inbox'); }}>Reply</button>
                        </div>
                      </div>
                    `)}
                  </div>
                </div>
              `}

              <!-- PAGE 5: CALENDAR -->
              ${currentView === 'calendar' && html`
                <div className="animate-fade" style=${{ height: '100%' }}>
                  <div className="calendar-layout">
                    
                    <!-- Main Calendar -->
                    <div className="calendar-main">
                      <div className="calendar-header">
                        <div className="flex align-center gap-2">
                          <h2 style=${{ fontSize: '1.1rem' }}>June 2026</h2>
                          <span style=${{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Today: June 25th</span>
                        </div>
                        <div className="flex gap-2">
                          <button className="btn btn-secondary ${calendarViewMode === 'month' ? 'active' : ''}" style=${{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }} onClick=${() => setCalendarViewMode('month')}>Month</button>
                          <button className="btn btn-secondary ${calendarViewMode === 'week' ? 'active' : ''}" style=${{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }} onClick=${() => setCalendarViewMode('week')}>Week</button>
                          <button className="btn btn-secondary ${calendarViewMode === 'agenda' ? 'active' : ''}" style=${{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }} onClick=${() => setCalendarViewMode('agenda')}>Agenda</button>
                        </div>
                      </div>

                      ${calendarViewMode === 'month' ? html`
                        <!-- Month Grid Simulation -->
                        <div className="calendar-grid-month">
                          <!-- Weekday Labels -->
                          <div className="calendar-weekday">Mon</div>
                          <div className="calendar-weekday">Tue</div>
                          <div className="calendar-weekday">Wed</div>
                          <div className="calendar-weekday">Thu</div>
                          <div className="calendar-weekday">Fri</div>
                          <div className="calendar-weekday">Sat</div>
                          <div className="calendar-weekday">Sun</div>

                          <!-- Calendar Days -->
                          ${Array.from({ length: 30 }).map((_, idx) => {
                            const day = idx + 1;
                            const isToday = day === 25;
                            const dayEvents = events.filter(ev => parseInt(ev.date.split('-')[2]) === day);
                            return html`
                              <div key=${idx} className="calendar-day-cell current-month ${isToday ? 'today' : ''}">
                                <div className="calendar-day-number">${day}</div>
                                <div className="calendar-events-container">
                                  ${dayEvents.map(ev => html`
                                    <div key=${ev.id} className="calendar-event-pill event-${ev.type}" title="${ev.title} (${ev.start})">
                                      ${ev.title}
                                    </div>
                                  `)}
                                </div>
                              </div>
                            `;
                          })}
                        </div>
                      ` : html`
                        <!-- Agenda List Simulation -->
                        <div style=${{ overflowY: 'auto', padding: '1rem' }}>
                          ${events.map(ev => html`
                            <div key=${ev.id} className="p-3 border-bottom flex justify-between align-center" style=${{ borderBottom: '1px solid var(--border-color)' }}>
                              <div>
                                <span className="event-indigo" style=${{ fontSize: '0.72rem', padding: '0.1rem 0.4rem', borderRadius: 4, marginRight: '0.5rem' }}>${ev.calendar}</span>
                                <span style=${{ fontWeight: 'bold', fontSize: '0.9rem' }}>${ev.title}</span>
                              </div>
                              <div style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                ${ev.date} @ ${ev.start} - ${ev.end}
                              </div>
                            </div>
                          `)}
                        </div>
                      `}
                    </div>

                    <!-- Side Scheduling Assistant -->
                    <div className="calendar-assistant-panel flex flex-col gap-4">
                      <div className="dashboard-card">
                        <div className="flex align-center gap-1" style=${{ fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '0.75rem', color: 'var(--accent-secondary)' }}>
                          <${Sparkles} size=${14} />
                          AI Scheduler
                        </div>
                        <p style=${{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.4 }}>
                          I read Arthur Vance's email proposing a sync on Friday. Would you like me to book it?
                        </p>
                        <div style=${{ background: 'var(--bg-tertiary)', padding: '0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', marginBottom: '1rem' }}>
                          <div style=${{ fontSize: '0.75rem', fontWeight: 'bold' }}>Arthur Vance Proposal:</div>
                          <div style=${{ fontSize: '0.72rem', color: 'var(--accent-primary)', marginTop: '0.15rem' }}>Friday morning 10:00 AM</div>
                          <div style=${{ fontSize: '0.7rem', color: 'var(--success)', marginTop: '0.25rem' }}>✓ Slot is currently open</div>
                        </div>
                        <button className="btn btn-primary" style=${{ width: '100%', fontSize: '0.8rem', padding: '0.5rem' }} onClick=${() => {
                          const newMeeting = {
                            id: `ev-ai-${Date.now()}`,
                            title: ' Arthur Vance Discussion',
                            date: '2026-06-26',
                            start: '10:00 AM',
                            end: '10:30 AM',
                            type: 'emerald',
                            calendar: 'Google Calendar'
                          };
                          setEvents(prev => [...prev, newMeeting]);
                          triggerToast('Meeting Scheduled', 'Calendar slot booked & invite dispatched.', 'success');
                        }}>
                          Book Slot & Notify
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              `}

              <!-- PAGE 11: AI EXECUTIVE BRIEFING -->
              ${currentView === 'briefing' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '1.5rem' }}>
                    <div>
                      <h2 className="flex align-center gap-2">
                        <${Sparkles} size=${22} style=${{ color: 'var(--accent-secondary)' }} />
                        AI Executive Briefing
                      </h2>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Automated Daily Brief synthesizing inbox emails, developer chats, and business chats.</p>
                    </div>
                    <button className="btn btn-primary" onClick=${handleRegenerateBriefing} disabled=${briefingGenerating}>
                      <${RefreshCw} size=${14} className=${briefingGenerating ? 'animate-spin-slow' : ''} />
                      ${briefingGenerating ? 'Analyzing data...' : 'Regenerate Brief'}
                    </button>
                  </div>

                  ${briefingGenerating ? html`
                    <div className="dashboard-card flex justify-center align-center p-8" style=${{ minHeight: '300px' }}>
                      <div className="text-center">
                        <div className="animate-spin-slow" style=${{ display: 'inline-block', marginBottom: '1rem', color: 'var(--accent-secondary)' }}>
                          <${Sparkles} size=${36} />
                        </div>
                        <h3>AI Engine is reading all pipelines...</h3>
                        <p style=${{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                          Reading Gmail inbox, Outlook schedules, Slack chat histories, WhatsApp Business queries, and Teams mentions...
                        </p>
                      </div>
                    </div>
                  ` : html`
                    <div className="grid" style=${{ gridTemplateColumns: '2fr 1fr', gap: '1.5rem', alignItems: 'flex-start' }}>
                      
                      <div className="flex flex-col gap-6">
                        <!-- Briefing Summary Hero Panel -->
                        <div className="dashboard-card" style=${{ background: 'radial-gradient(circle at top left, var(--accent-secondary-rgba) 0%, var(--bg-secondary) 80%)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                          <h3 style=${{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <${Info} size=${16} style=${{ color: 'var(--accent-secondary)' }} />
                            Daily Overview Synthesis
                          </h3>
                          <p style=${{ fontSize: '1rem', lineHeight: '1.6', fontWeight: '500' }}>
                            ${briefingData.summary}
                          </p>
                        </div>

                        <!-- Pipeline breakdown cards -->
                        <div className="dashboard-card">
                          <h3 style=${{ marginBottom: '1.25rem' }}>Account Pipeline Breakdowns</h3>
                          <div className="grid" style=${{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                            
                            <!-- Email pipeline brief -->
                            <div style=${{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                              <h4 style=${{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--accent-primary)' }}>
                                <${Mail} size=${16} />
                                Emails (Gmail & Outlook)
                              </h4>
                              <ul style=${{ fontSize: '0.8rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <li><strong>Elena Rostova (Gmail):</strong> Needs reviews on Q3 Strategy board deck by tomorrow 5 PM.</li>
                                <li><strong>Arthur Vance (Outlook):</strong> Proposes Friday morning 10 AM seed round term sheet alignment.</li>
                              </ul>
                            </div>

                            <!-- Chat pipeline brief -->
                            <div style=${{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                              <h4 style=${{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--success)' }}>
                                <${MessageSquare} size=${16} />
                                Dev Teams Chats (Slack & Teams)
                              </h4>
                              <ul style=${{ fontSize: '0.8rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <li><strong>Teams (@Executive):</strong> Sarah Jenkins wants summer budget sign-off. assets in drive.</li>
                                <li><strong>Slack (#finance-reporting):</strong> David Chen compiled hosting burn report (saved 14% budget).</li>
                              </ul>
                            </div>

                            <!-- Business pipeline brief -->
                            <div style=${{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                              <h4 style=${{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--accent-cyan)' }}>
                                <${MessageCircle} size=${16} />
                                Business & Customer Chats
                              </h4>
                              <ul style=${{ fontSize: '0.8rem', paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <li><strong>WhatsApp Business:</strong> Enterprise upgrade lead of 45 users hit card processor bug.</li>
                                <li><strong>LinkedIn Inbox:</strong> Connection note from Mark Zuckerberg discussing AI agent automation sync.</li>
                              </ul>
                            </div>

                          </div>
                        </div>
                      </div>

                      <!-- Action items sidebar column -->
                      <div className="dashboard-card">
                        <h3 style=${{ fontSize: '1.05rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <${CheckCircle2} size=${16} style=${{ color: 'var(--success)' }} />
                          Extracted Action Items
                        </h3>
                        <div style=${{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          ${briefingData.actionItems.length === 0 ? html`
                            <div className="p-4 text-center text-muted" style=${{ fontSize: '0.8rem' }}>No action items extracted. Everything is up to date!</div>
                          ` : briefingData.actionItems.map(item => html`
                            <div 
                              key=${item.id} 
                              style=${{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
                            >
                              <div className="flex justify-between align-center" style=${{ fontSize: '0.72rem' }}>
                                <span style=${{ fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase' }}>${item.source}</span>
                                <span style=${{ background: 'var(--accent-primary-rgba)', color: 'var(--accent-primary)', padding: '0.05rem 0.35rem', borderRadius: 4, fontWeight: 'bold' }}>
                                  ${item.type}
                                </span>
                              </div>
                              <div style=${{ fontSize: '0.8rem', fontWeight: '500', lineHeight: '1.4' }}>${item.text}</div>
                              <div className="flex gap-2 justify-end" style=${{ marginTop: '0.25rem' }}>
                                ${item.type === 'task' && html`
                                  <button className="btn btn-secondary" style=${{ fontSize: '0.72rem', padding: '0.25rem 0.5rem', borderRadius: 4 }} onClick=${() => {
                                    const newTask = {
                                      id: `t-brf-${Date.now()}`,
                                      title: item.text,
                                      desc: `Extracted from AI Daily Briefing (${item.source})`,
                                      status: 'todo',
                                      priority: 'high',
                                      date: new Date().toISOString().split('T')[0],
                                      assignee: 'Me',
                                      source: item.source
                                    };
                                    setTasks(prev => [newTask, ...prev]);
                                    triggerToast('Task Created', 'Added to Kanban To Do list.', 'success');
                                  }}>
                                    Add Task
                                  </button>
                                `}
                                ${item.type === 'event' && html`
                                  <button className="btn btn-secondary" style=${{ fontSize: '0.72rem', padding: '0.25rem 0.5rem', borderRadius: 4 }} onClick=${() => {
                                    setCurrentView('calendar');
                                  }}>
                                    Schedule
                                  </button>
                                `}
                                ${item.type === 'reply' && html`
                                  <button className="btn btn-primary" style=${{ fontSize: '0.72rem', padding: '0.25rem 0.5rem', borderRadius: 4 }} onClick=${() => {
                                    setSelectedEmailId(item.refId);
                                    setCurrentView('inbox');
                                  }}>
                                    Quick Reply
                                  </button>
                                `}
                              </div>
                            </div>
                          `)}
                        </div>
                      </div>

                    </div>
                  `}
                </div>
              `}

              <!-- PAGE 6: TASK PLANNER -->
              ${currentView === 'tasks' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '1.5rem' }}>
                    <div>
                      <h2>Workspace Task Board</h2>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Manage priorities. Tasks automatically populated from connected channels are flagged.</p>
                    </div>
                    <button className="btn btn-primary" onClick=${() => { setShowAddTaskModal(true); setNewTaskLane('todo'); }}>
                      <${Plus} size=${14} /> Add Task
                    </button>
                  </div>

                  <!-- KANBAN BOARD -->
                  <div className="kanban-board">
                    <!-- Column 1: Backlog -->
                    <div className="kanban-lane">
                      <div className="lane-header">
                        <span className="lane-title">Backlog</span>
                        <span className="lane-count">${tasks.filter(t => t.status === 'backlog').length}</span>
                      </div>
                      <div className="lane-cards">
                        ${tasks.filter(t => t.status === 'backlog').map(t => html`
                          <div key=${t.id} className="task-card" onClick=${() => {
                            setTasks(prev => prev.map(tk => tk.id === t.id ? { ...tk, status: 'todo' } : tk));
                            triggerToast('Task Moved', 'Status set to To Do.', 'default');
                          }}>
                            <div className="task-card-title">${t.title}</div>
                            <div className="task-card-desc">${t.desc}</div>
                            <div className="task-card-footer">
                              <span className="task-priority-badge priority-${t.priority}">${t.priority}</span>
                              <span className="task-due-date"><${Clock} size=${10} /> ${t.date}</span>
                            </div>
                          </div>
                        `)}
                      </div>
                    </div>

                    <!-- Column 2: Todo -->
                    <div className="kanban-lane">
                      <div className="lane-header" style=${{ borderTopColor: 'var(--accent-primary)' }}>
                        <span className="lane-title">To Do</span>
                        <span className="lane-count">${tasks.filter(t => t.status === 'todo').length}</span>
                      </div>
                      <div className="lane-cards">
                        ${tasks.filter(t => t.status === 'todo').map(t => html`
                          <div key=${t.id} className="task-card" onClick=${() => {
                            setTasks(prev => prev.map(tk => tk.id === t.id ? { ...tk, status: 'in-progress' } : tk));
                            triggerToast('Task Started', 'Status set to In Progress.', 'default');
                          }}>
                            <div className="task-card-title">${t.title}</div>
                            <div className="task-card-desc">${t.desc}</div>
                            <div className="task-card-footer">
                              <span className="task-priority-badge priority-${t.priority}">${t.priority}</span>
                              <span className="task-due-date"><${Clock} size=${10} /> ${t.date}</span>
                            </div>
                          </div>
                        `)}
                      </div>
                    </div>

                    <!-- Column 3: In Progress -->
                    <div className="kanban-lane">
                      <div className="lane-header" style=${{ borderTopColor: 'var(--warning)' }}>
                        <span className="lane-title">In Progress</span>
                        <span className="lane-count">${tasks.filter(t => t.status === 'in-progress').length}</span>
                      </div>
                      <div className="lane-cards">
                        ${tasks.filter(t => t.status === 'in-progress').map(t => html`
                          <div key=${t.id} className="task-card" onClick=${() => {
                            setTasks(prev => prev.map(tk => tk.id === t.id ? { ...tk, status: 'done' } : tk));
                            triggerToast('Task Completed', 'Checked off in project tracker.', 'success');
                          }}>
                            <div className="task-card-title">${t.title}</div>
                            <div className="task-card-desc">${t.desc}</div>
                            <div className="task-card-footer">
                              <span className="task-priority-badge priority-${t.priority}">${t.priority}</span>
                              <span className="task-due-date"><${Clock} size=${10} /> ${t.date}</span>
                            </div>
                          </div>
                        `)}
                      </div>
                    </div>

                    <!-- Column 4: Done -->
                    <div className="kanban-lane">
                      <div className="lane-header" style=${{ borderTopColor: 'var(--success)' }}>
                        <span className="lane-title">Done</span>
                        <span className="lane-count">${tasks.filter(t => t.status === 'done').length}</span>
                      </div>
                      <div className="lane-cards">
                        ${tasks.filter(t => t.status === 'done').map(t => html`
                          <div key=${t.id} className="task-card" style=${{ opacity: 0.65 }}>
                            <div className="task-card-title" style=${{ textDecoration: 'line-through' }}>${t.title}</div>
                            <div className="task-card-desc">${t.desc}</div>
                            <div className="task-card-footer">
                              <span className="task-priority-badge priority-low">Completed</span>
                              <span className="task-due-date">Checked</span>
                            </div>
                          </div>
                        `)}
                      </div>
                    </div>
                  </div>

                  <!-- Task Modals -->
                  ${showAddTaskModal && html`
                    <div className="omnibar-overlay" onClick=${() => setShowAddTaskModal(false)}>
                      <div className="omnibar-modal" style=${{ width: '400px', padding: '1.5rem' }} onClick=${e => e.stopPropagation()}>
                        <h3 style=${{ marginBottom: '1rem' }}>Create Workspace Task</h3>
                        <form onSubmit=${handleCreateTask}>
                          <div className="form-group">
                            <label className="form-label">Title</label>
                            <input type="text" className="form-input" required value=${newTaskTitle} onChange=${e => setNewTaskTitle(e.target.value)} placeholder="e.g. Review legal NDA" />
                          </div>
                          <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea className="form-input" value=${newTaskDesc} onChange=${e => setNewTaskDesc(e.target.value)} placeholder="Provide task context..."></textarea>
                          </div>
                          <div className="form-group">
                            <label className="form-label">Priority</label>
                            <select className="form-input" value=${newTaskPriority} onChange=${e => setNewTaskPriority(e.target.value)}>
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                          </div>
                          <div className="flex gap-2 justify-end" style=${{ marginTop: '1.5rem' }}>
                            <button type="button" className="btn btn-secondary" onClick=${() => setShowAddTaskModal(false)}>Cancel</button>
                            <button type="submit" className="btn btn-primary">Save Task</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  `}
                </div>
              `}

              <!-- PAGE 7: AI CHAT ASSISTANT -->
              ${currentView === 'assistant' && html`
                <div className="animate-fade" style=${{ height: '100%' }}>
                  <div className="assistant-chat-panel">
                    
                    <div className="chat-message-list">
                      ${assistantMessages.map(msg => html`
                        <div key=${msg.id} className="chat-msg ${msg.sender === 'user' ? 'user-sent' : 'ai-sent'}">
                          <div className="chat-msg-avatar">
                            ${msg.sender === 'user' ? html`<${User} size=${16} />` : html`<${Sparkles} size=${16} />`}
                          </div>
                          <div>
                            <div className="chat-msg-bubble">
                              ${msg.isTyping ? html`
                                <div>
                                  <span className="typing-dot"></span>
                                  <span className="typing-dot"></span>
                                  <span className="typing-dot"></span>
                                </div>
                              ` : msg.text}
                            </div>
                            <div className="chat-msg-time">${msg.time}</div>
                          </div>
                        </div>
                      `)}
                    </div>

                    <div className="chat-input-row flex flex-col gap-2" style=${{ background: 'var(--bg-tertiary)' }}>
                      <!-- Quick Prompts tags -->
                      <div className="flex gap-2 flex-wrap" style=${{ marginBottom: '0.25rem' }}>
                        <button className="btn-ai-prompt" onClick=${() => { setAssistantText('Summarize my unread inbox'); }}>Summarize Inbox</button>
                        <button className="btn-ai-prompt" onClick=${() => { setAssistantText('Create task: Upload Q3 estratégia files'); }}>Create Task</button>
                        <button className="btn-ai-prompt" onClick=${() => { setAssistantText('Schedule alignment call on Friday morning'); }}>Schedule Meeting</button>
                      </div>

                      <form onSubmit=${handleAssistantCommandSubmit} style=${{ position: 'relative', width: '100%' }} className="flex gap-2">
                        <div className="chat-input-wrapper">
                          <input 
                            type="text" 
                            className="chat-textbox" 
                            value=${assistantText}
                            onChange=${e => setAssistantText(e.target.value)}
                            placeholder="Type a natural language command (e.g., 'Summarize inbox', 'create task file document')..."
                          />
                        </div>
                        <button type="submit" className="chat-send-btn">
                          <${Send} size=${16} />
                        </button>
                      </form>
                    </div>

                  </div>
                </div>
              `}

              <!-- PAGE 8: AUTOMATION ENGINE -->
              ${currentView === 'automations' && html`
                <div className="animate-fade">
                  <div className="flex justify-between align-center" style=${{ marginBottom: '1.5rem' }}>
                    <div>
                      <h2>No-Code Automation Builder</h2>
                      <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Connect trigger hooks with custom action scripts. Build background workflow listeners.</p>
                    </div>
                    <button className="btn btn-primary" onClick=${() => setShowAddAutomationModal(true)}>
                      <${Plus} size=${14} /> Add Custom Automation
                    </button>
                  </div>

                  <!-- CANONICAL AUTOMATION DIAGRAM VIEW -->
                  <div className="automation-canvas">
                    
                    <div className="automation-node">
                      <div className="node-badge">1. Trigger Event</div>
                      <div className="node-title">New Email Recieved</div>
                      <div className="node-desc">Source matches Gmail or Outlook pipeline relay.</div>
                    </div>
                    
                    <div className="automation-arrow"></div>

                    <div className="automation-node">
                      <div className="node-badge" style=${{ background: 'var(--warning-rgba)', color: 'var(--warning)' }}>2. Condition Filter</div>
                      <div className="node-title">Sender matches CEO</div>
                      <div className="node-desc">Includes "Elena Rostova" in mail headers.</div>
                    </div>

                    <div className="automation-arrow"></div>

                    <div className="automation-node">
                      <div className="node-badge" style=${{ background: 'var(--success-rgba)', color: 'var(--success)' }}>3. Active Action</div>
                      <div className="node-title">Mark priority & Create task</div>
                      <div className="node-desc">Triggers automatic task creator in todo column.</div>
                    </div>

                  </div>

                  <!-- Automation Modal -->
                  ${showAddAutomationModal && html`
                    <div className="omnibar-overlay" onClick=${() => setShowAddAutomationModal(false)}>
                      <div className="omnibar-modal" style=${{ width: '400px', padding: '1.5rem' }} onClick=${e => e.stopPropagation()}>
                        <h3 style=${{ marginBottom: '1rem' }}>Create Automation Logic</h3>
                        <form onSubmit=${handleCreateAutomation}>
                          <div className="form-group">
                            <label className="form-label">Rule Name</label>
                            <input type="text" className="form-input" required value=${newAutoName} onChange=${e => setNewAutoName(e.target.value)} placeholder="e.g. CEO Urgent Blocker" />
                          </div>
                          <div className="form-group">
                            <label className="form-label">WHEN (Trigger)</label>
                            <select className="form-input" value=${newAutoTrigger} onChange=${e => setNewAutoTrigger(e.target.value)}>
                              <option>Email from Elena Rostova (CEO)</option>
                              <option>Incoming message on WhatsApp Business</option>
                              <option>Slack message in #finance-reporting</option>
                            </select>
                          </div>
                          <div className="form-group">
                            <label className="form-label">AND IF (Condition)</label>
                            <input type="text" className="form-input" value=${newAutoCondition} onChange=${e => setNewAutoCondition(e.target.value)} placeholder="e.g. Subject contains Urgent" />
                          </div>
                          <div className="form-group">
                            <label className="form-label">THEN (Action)</label>
                            <select className="form-input" value=${newAutoAction} onChange=${e => setNewAutoAction(e.target.value)}>
                              <option>Mark priority</option>
                              <option>Create backlog task</option>
                              <option>Draft AI response automatically</option>
                            </select>
                          </div>
                          <div className="flex gap-2 justify-end" style=${{ marginTop: '1.5rem' }}>
                            <button type="button" className="btn btn-secondary" onClick=${() => setShowAddAutomationModal(false)}>Cancel</button>
                            <button type="submit" className="btn btn-primary">Deploy Rule</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  `}
                </div>
              `}

              <!-- PAGE 9: ANALYTICS -->
              ${currentView === 'analytics' && html`
                <div className="animate-fade">
                  <div style=${{ marginBottom: '1.5rem' }}>
                    <h2>Analytics & Work Audits</h2>
                    <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Interactive graphs visualizing team output, mail processing speed, and AI accuracy ratings.</p>
                  </div>

                  <div className="dashboard-grid" style=${{ gridTemplateColumns: '1fr 1fr', marginBottom: '2rem' }}>
                    
                    <!-- Line Chart Card -->
                    <div className="dashboard-card">
                      <div className="flex justify-between align-center">
                        <h3>Response Metrics (Weekly average)</h3>
                        <span style=${{ fontSize: '0.75rem', background: 'var(--accent-primary-rgba)', color: 'var(--accent-primary)', padding: '0.1rem 0.5rem', borderRadius: 4 }}>Last 7 Days</span>
                      </div>
                      
                      <div className="chart-container">
                        <svg className="chart-svg" viewBox="0 0 400 200">
                          <defs>
                            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.4"></stop>
                              <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.0"></stop>
                            </linearGradient>
                          </defs>
                          
                          <!-- Grid Lines -->
                          <line x1="40" y1="40" x2="380" y2="40" className="chart-grid-line" />
                          <line x1="40" y1="100" x2="380" y2="100" className="chart-grid-line" />
                          <line x1="40" y1="160" x2="380" y2="160" className="chart-grid-line" />
                          
                          <!-- Area Fill -->
                          <path d="M 40 160 L 40 120 Q 96 60 153 100 T 266 50 T 380 70 L 380 160 Z" className="chart-path-fill" />
                          
                          <!-- Line -->
                          <path d="M 40 120 Q 96 60 153 100 T 266 50 T 380 70" className="chart-path-line" />
                          
                          <!-- Interactive Dots -->
                          <circle cx="40" cy="120" r="4" className="chart-dot" />
                          <circle cx="96" cy="75" r="4" className="chart-dot" />
                          <circle cx="153" cy="100" r="4" className="chart-dot" />
                          <circle cx="209" cy="65" r="4" className="chart-dot" />
                          <circle cx="266" cy="50" r="4" className="chart-dot" />
                          <circle cx="323" cy="90" r="4" className="chart-dot" />
                          <circle cx="380" cy="70" r="4" className="chart-dot" />
                          
                          <!-- Axis Text Labels -->
                          <text x="40" y="180" className="chart-axis-text" textAnchor="middle">Mon</text>
                          <text x="96" y="180" className="chart-axis-text" textAnchor="middle">Tue</text>
                          <text x="153" y="180" className="chart-axis-text" textAnchor="middle">Wed</text>
                          <text x="209" y="180" className="chart-axis-text" textAnchor="middle">Thu</text>
                          <text x="266" y="180" className="chart-axis-text" textAnchor="middle">Fri</text>
                          <text x="323" y="180" className="chart-axis-text" textAnchor="middle">Sat</text>
                          <text x="380" y="180" className="chart-axis-text" textAnchor="middle">Sun</text>
                        </svg>
                      </div>
                    </div>

                    <!-- Bar Chart Card -->
                    <div className="dashboard-card">
                      <div className="flex justify-between align-center">
                        <h3>Emails & Messages Volume (Processed)</h3>
                        <span style=${{ fontSize: '0.75rem', background: 'var(--accent-secondary-rgba)', color: 'var(--accent-secondary)', padding: '0.1rem 0.5rem', borderRadius: 4 }}>Pipelines Volume</span>
                      </div>
                      
                      <div className="chart-container">
                        <svg className="chart-svg" viewBox="0 0 400 200">
                          <!-- Grid lines -->
                          <line x1="40" y1="40" x2="380" y2="40" className="chart-grid-line" />
                          <line x1="40" y1="100" x2="380" y2="100" className="chart-grid-line" />
                          <line x1="40" y1="160" x2="380" y2="160" className="chart-grid-line" />
                          
                          <!-- Bars -->
                          <rect x="60" y="70" width="30" height="90" className="chart-bar" />
                          <rect x="120" y="50" width="30" height="110" className="chart-bar" style=${{ fill: 'var(--accent-primary)' }} />
                          <rect x="180" y="100" width="30" height="60" className="chart-bar" />
                          <rect x="240" y="40" width="30" height="120" className="chart-bar" style=${{ fill: 'var(--accent-cyan)' }} />
                          <rect x="300" y="80" width="30" height="80" className="chart-bar" />
                          
                          <!-- X axis labels -->
                          <text x="75" y="180" className="chart-axis-text" textAnchor="middle">Gmail</text>
                          <text x="135" y="180" className="chart-axis-text" textAnchor="middle">Slack</text>
                          <text x="195" y="180" className="chart-axis-text" textAnchor="middle">Outlook</text>
                          <text x="255" y="180" className="chart-axis-text" textAnchor="middle">Teams</text>
                          <text x="315" y="180" className="chart-axis-text" textAnchor="middle">WhatsApp</text>
                        </svg>
                      </div>
                    </div>

                  </div>
                </div>
              `}

              <!-- PAGE 10: SETTINGS -->
              ${currentView === 'settings' && html`
                <div className="animate-fade">
                  <div style=${{ marginBottom: '1.5rem' }}>
                    <h2>Workspace Connections & Core Settings</h2>
                    <p style=${{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Configure integrations, customize instructions for the AI assistant and database.</p>
                  </div>

                  <!-- Integrations settings -->
                  <div className="settings-section">
                    <h3 style=${{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Connected Accounts</h3>
                    
                    <div className="settings-row">
                      <div className="settings-info">
                        <span className="settings-title">Gmail Integration</span>
                        <span className="settings-desc">Allow AI Executive to monitor inbox and compile response drafts.</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked=${settings.gmailConnected} onChange=${() => setSettings({ ...settings, gmailConnected: !settings.gmailConnected })} />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="settings-row">
                      <div className="settings-info">
                        <span className="settings-title">Slack Workspace Hub</span>
                        <span className="settings-desc">Fetch and respond to urgent mentions in authorized developer channels.</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked=${settings.slackConnected} onChange=${() => setSettings({ ...settings, slackConnected: !settings.slackConnected })} />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="settings-row">
                      <div className="settings-info">
                        <span className="settings-title">WhatsApp Business API</span>
                        <span className="settings-desc">Receive incoming customer messages and compile draft answers.</span>
                      </div>
                      <label className="switch">
                        <input type="checkbox" checked=${settings.whatsappConnected} onChange=${() => setSettings({ ...settings, whatsappConnected: !settings.whatsappConnected })} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <!-- AI Rules configuration -->
                  <div className="settings-section">
                    <h3 style=${{ fontSize: '1.1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>AI Copilot Instructions</h3>
                    
                    <div className="form-group" style=${{ marginTop: '1rem' }}>
                      <label className="form-label">Global AI Default Response Tone</label>
                      <select 
                        className="form-input" 
                        value=${settings.aiTone} 
                        onChange=${e => setSettings({ ...settings, aiTone: e.target.value })}
                        style=${{ maxWidth: '300px' }}
                      >
                        <option>Professional</option>
                        <option>Casual</option>
                        <option>Concise</option>
                        <option>Persuasive</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Maximum Response Length</label>
                      <input 
                        type="number" 
                        className="form-input" 
                        value=${settings.aiMaxLength}
                        onChange=${e => setSettings({ ...settings, aiMaxLength: parseInt(e.target.value) })}
                        style=${{ maxWidth: '150px' }} 
                      />
                    </div>
                  </div>
                </div>
              `}

            </div>
          </main>
        </div>
      `}
    </div>
  `;
}

// --- RENDER APP ---
const rootEl = document.getElementById('root');
const root = ReactDOM.createRoot(rootEl);
root.render(React.createElement(App));
