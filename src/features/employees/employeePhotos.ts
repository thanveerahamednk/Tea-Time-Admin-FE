import photo01 from '../../assets/employee-avatars/employee-01.jpg';
import photo02 from '../../assets/employee-avatars/employee-02.jpg';
import photo03 from '../../assets/employee-avatars/employee-03.jpg';
import photo04 from '../../assets/employee-avatars/employee-04.jpg';
import photo05 from '../../assets/employee-avatars/employee-05.jpg';
import photo06 from '../../assets/employee-avatars/employee-06.jpg';
import photo07 from '../../assets/employee-avatars/employee-07.jpg';
import photo08 from '../../assets/employee-avatars/employee-08.jpg';
import photo09 from '../../assets/employee-avatars/employee-09.jpg';
import photo10 from '../../assets/employee-avatars/employee-10.jpg';
import type { Employee } from '../../types';

const photos = [photo01, photo02, photo03, photo04, photo05, photo06, photo07, photo08, photo09, photo10];

/** Bundled placeholder photos; an employee's uploaded photo always takes precedence. */
export const getEmployeePhoto = ({ id, photoUrl }: Pick<Employee, 'id' | 'photoUrl'>) => {
  if (photoUrl) return photoUrl;
  const demoId = /^emp-(\d+)$/.exec(id);
  const index = demoId ? Number(demoId[1]) - 1 : Array.from(id).reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return photos[index % photos.length];
};
