import { startCompletionView } from '../../completions/completion.view.ts';
import { startCourseView } from '../../courses/course.view.ts';
import { startEnrollmentView } from '../../enrollments/enrollment.view.ts';
import { startPathView } from '../../paths/path.view.ts';
import { startPrerequisiteView } from '../../prerequisites/prerequisite.view.ts';
import { startTaskView } from '../../tasks/task.view.ts';
import { startUserView } from '../../users/user.view.ts';

startPathView();
startCourseView();
startPrerequisiteView();
startEnrollmentView();
startCompletionView();
startUserView();
startTaskView();

