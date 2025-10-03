import React from 'react';
import { SvgProps } from 'react-native-svg';
interface LessonCardProps {
    lesson: {
        topic: string;
        name: string;
        icon: React.FC<SvgProps>;
        status: 'completed' | 'in-progress' | 'not-started';
    };
    onPress: () => void;
}
declare const LessonCard: (props: LessonCardProps) => React.JSX.Element;
export default LessonCard;
