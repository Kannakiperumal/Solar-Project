import { GET_DATA_FOR_ONE_DAY , RESET_DATA_FOR_ONE_DAY} from "../actions/types";

const initialState = {
  dataForOneDay: [],  
};

const oneDayReportReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_DATA_FOR_ONE_DAY:
      console.log('Reducer updating state with data:', action.payload); 
      return {
        ...state,
        dataForOneDay: action.payload || [],  
      };
      case RESET_DATA_FOR_ONE_DAY:
            return initialState;
    default:
      return state;
  }
};

export default oneDayReportReducer;
