// Material Symbols (Rounded, weight 400). Only the icons imported here end up in the bundle.
// Add a name to this list to use a new icon.
import i_menu from "@material-symbols/svg-400/rounded/menu.svg?raw";
import i_close from "@material-symbols/svg-400/rounded/close.svg?raw";
import i_dark_mode from "@material-symbols/svg-400/rounded/dark_mode.svg?raw";
import i_light_mode from "@material-symbols/svg-400/rounded/light_mode.svg?raw";
import i_arrow_downward from "@material-symbols/svg-400/rounded/arrow_downward.svg?raw";
import i_arrow_forward from "@material-symbols/svg-400/rounded/arrow_forward.svg?raw";
import i_arrow_back from "@material-symbols/svg-400/rounded/arrow_back.svg?raw";
import i_devices from "@material-symbols/svg-400/rounded/devices.svg?raw";
import i_factory from "@material-symbols/svg-400/rounded/factory.svg?raw";
import i_widgets from "@material-symbols/svg-400/rounded/widgets.svg?raw";
import i_accessibility_new from "@material-symbols/svg-400/rounded/accessibility_new.svg?raw";
import i_check from "@material-symbols/svg-400/rounded/check.svg?raw";
import i_lock from "@material-symbols/svg-400/rounded/lock.svg?raw";
import i_lock_fill from "@material-symbols/svg-400/rounded/lock-fill.svg?raw";
import i_public_fill from "@material-symbols/svg-400/rounded/public-fill.svg?raw";
import i_search from "@material-symbols/svg-400/rounded/search.svg?raw";
import i_account_tree from "@material-symbols/svg-400/rounded/account_tree.svg?raw";
import i_draw from "@material-symbols/svg-400/rounded/draw.svg?raw";
import i_palette from "@material-symbols/svg-400/rounded/palette.svg?raw";
import i_task_alt from "@material-symbols/svg-400/rounded/task_alt.svg?raw";
import i_design_services from "@material-symbols/svg-400/rounded/design_services.svg?raw";
import i_code from "@material-symbols/svg-400/rounded/code.svg?raw";
import i_support_agent from "@material-symbols/svg-400/rounded/support_agent.svg?raw";
import i_keyboard_arrow_down from "@material-symbols/svg-400/rounded/keyboard_arrow_down.svg?raw";
import i_school from "@material-symbols/svg-400/rounded/school.svg?raw";
import i_location_on from "@material-symbols/svg-400/rounded/location_on.svg?raw";
import i_send from "@material-symbols/svg-400/rounded/send.svg?raw";
import i_edit from "@material-symbols/svg-400/rounded/edit.svg?raw";
import i_home from "@material-symbols/svg-400/rounded/home.svg?raw";
import i_work from "@material-symbols/svg-400/rounded/work.svg?raw";
import i_route from "@material-symbols/svg-400/rounded/route.svg?raw";
import i_history from "@material-symbols/svg-400/rounded/history.svg?raw";
import i_person from "@material-symbols/svg-400/rounded/person.svg?raw";
import i_mail from "@material-symbols/svg-400/rounded/mail.svg?raw";
import i_open_in_new from "@material-symbols/svg-400/rounded/open_in_new.svg?raw";
import i_format_quote_fill from "@material-symbols/svg-400/rounded/format_quote-fill.svg?raw";
import i_forum from "@material-symbols/svg-400/rounded/forum.svg?raw";
import i_check_circle_fill from "@material-symbols/svg-400/rounded/check_circle-fill.svg?raw";
import i_error_fill from "@material-symbols/svg-400/rounded/error-fill.svg?raw";
import i_account_balance from "@material-symbols/svg-400/rounded/account_balance.svg?raw";
import i_cloud from "@material-symbols/svg-400/rounded/cloud.svg?raw";
import i_chevron_left from "@material-symbols/svg-400/rounded/chevron_left.svg?raw";
import i_chevron_right from "@material-symbols/svg-400/rounded/chevron_right.svg?raw";

const icons = {
  "menu": i_menu,
  "close": i_close,
  "dark_mode": i_dark_mode,
  "light_mode": i_light_mode,
  "arrow_downward": i_arrow_downward,
  "arrow_forward": i_arrow_forward,
  "arrow_back": i_arrow_back,
  "devices": i_devices,
  "factory": i_factory,
  "widgets": i_widgets,
  "accessibility_new": i_accessibility_new,
  "check": i_check,
  "lock": i_lock,
  "lock-fill": i_lock_fill,
  "public-fill": i_public_fill,
  "search": i_search,
  "account_tree": i_account_tree,
  "draw": i_draw,
  "palette": i_palette,
  "task_alt": i_task_alt,
  "design_services": i_design_services,
  "code": i_code,
  "support_agent": i_support_agent,
  "keyboard_arrow_down": i_keyboard_arrow_down,
  "school": i_school,
  "location_on": i_location_on,
  "send": i_send,
  "edit": i_edit,
  "home": i_home,
  "work": i_work,
  "route": i_route,
  "history": i_history,
  "person": i_person,
  "mail": i_mail,
  "open_in_new": i_open_in_new,
  "format_quote-fill": i_format_quote_fill,
  "forum": i_forum,
  "check_circle-fill": i_check_circle_fill,
  "error-fill": i_error_fill,
  "account_balance": i_account_balance,
  "cloud": i_cloud,
  "chevron_left": i_chevron_left,
  "chevron_right": i_chevron_right,
};

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 24, className = "" }: IconProps) {
  const svg = icons[name]
    .replace(/width="\d+"/, `width="${size}"`)
    .replace(/height="\d+"/, `height="${size}"`)
    .replace("<svg ", '<svg fill="currentColor" aria-hidden="true" focusable="false" ');
  return (
    <span
      className={`inline-flex shrink-0 ${className}`}
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
