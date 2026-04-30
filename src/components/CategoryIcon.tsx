import React from 'react';
import { Image } from 'react-native';
import {
  Banknote,
  BookOpenText,
  BriefcaseBusiness,
  CircuitBoard,
  Code2,
  Database,
  FileCode2,
  FolderKanban,
  GraduationCap,
  HeartPulse,
  LaptopMinimalCheck,
  MonitorSmartphone,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react-native';

type CategoryIconProps = {
  iconName: string;
  color: string;
  size?: number;
};

const iconMap = {
  'banknote': Banknote,
  'book-open-text': BookOpenText,
  'briefcase-business': BriefcaseBusiness,
  'circuit-board': CircuitBoard,
  'code-2': Code2,
  'database': Database,
  'file-code-2': FileCode2,
  'folder-kanban': FolderKanban,
  'graduation-cap': GraduationCap,
  'heart-pulse': HeartPulse,
  'laptop-minimal-check': LaptopMinimalCheck,
  'monitor-smartphone': MonitorSmartphone,
  'server': Server,
  'smartphone': Smartphone,
  'wrench': Wrench,
} as const;

export function CategoryIcon({ iconName, color, size = 22 }: CategoryIconProps): React.JSX.Element {
  const Icon = iconMap[iconName as keyof typeof iconMap] ?? FolderKanban;

  if (iconName.startsWith('http')) {
    return <Image source={{ uri: iconName }} style={{ width: size, height: size, borderRadius: 4 }} />;
  }

  return <Icon color={color} size={size} strokeWidth={2.2} />;
}