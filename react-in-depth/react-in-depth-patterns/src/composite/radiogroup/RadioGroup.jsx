import { RadiGroupContext } from "./contexts";
import { Option } from "./Option";
import { Details } from "./Details";
import { useContextValue } from "./hooks/useContextValue";

export function RadioGroup({ children, name, onChange}) {

    const contextValue = useContextValue({name, onChange})

    const style = {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      };

    return (
        <div style={style}>
            <RadiGroupContext.Provider value={contextValue}>
                {children}
            </RadiGroupContext.Provider>
        </div>
    )
}

RadioGroup.Option = Option;
RadioGroup.Details = Details;
