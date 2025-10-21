import type { ComponentType } from "react";
import type { AccessControlProps, InjectedProps } from "../access-controlTypes";


const userRole = "admin";

export const withAccessControl = <P extends object> ( WrappedComponent: ComponentType<P & InjectedProps> ) => {

    return (props: P & AccessControlProps) => {
        const { roles, fallbackComponent: Fallback, injectedProps = {}, ...restProps } = props;

        const hasAccess = roles.includes(userRole);

        if ( !hasAccess ) {
            return <Fallback />;
        }


        const mergedProps = {
            ...restProps,
            ...injectedProps,
        };

        return <WrappedComponent {...(mergedProps as P & InjectedProps)} />;

    };
};